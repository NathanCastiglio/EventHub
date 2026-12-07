import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../auth.js';

const router = Router();

const SELECT_EVENT = `
  SELECT e.*, u.nome AS organizador_nome, COUNT(r.id)::int AS inscritos
  FROM events e
  JOIN users u ON u.id = e.organizador_id
  LEFT JOIN registrations r ON r.event_id = e.id`;

function validate(body) {
  const { titulo, data, vagas } = body;
  if (!titulo || !titulo.trim()) return 'Título é obrigatório';
  if (!data || Number.isNaN(Date.parse(data))) return 'Data inválida';
  if (!Number.isInteger(Number(vagas)) || Number(vagas) < 1) return 'Vagas deve ser um número inteiro maior que zero';
  return null;
}

// Retorna o evento se o usuário for o dono; caso contrário já responde com erro.
async function getOwnedEvent(req, res) {
  const { rows } = await pool.query('SELECT * FROM events WHERE id = $1', [req.params.id]);
  if (!rows[0]) { res.status(404).json({ error: 'Evento não encontrado' }); return null; }
  if (rows[0].organizador_id !== req.user.id) { res.status(403).json({ error: 'Apenas o organizador pode fazer isso' }); return null; }
  return rows[0];
}

// LISTAR (público) com busca e filtro
router.get('/', async (req, res, next) => {
  try {
    const q = req.query.q?.trim() || null;
    const categoria = req.query.categoria?.trim() || null;
    const { rows } = await pool.query(
      `${SELECT_EVENT}
       WHERE ($1::text IS NULL OR e.titulo ILIKE '%' || $1 || '%' OR e.cidade ILIKE '%' || $1 || '%')
         AND ($2::text IS NULL OR e.categoria = $2)
       GROUP BY e.id, u.nome
       ORDER BY e.data ASC`,
      [q, categoria]
    );
    res.json(rows);
  } catch (err) { next(err); }
});

// DETALHE (público)
router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query(`${SELECT_EVENT} WHERE e.id = $1 GROUP BY e.id, u.nome`, [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Evento não encontrado' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// CRIAR
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ error });
    const { titulo, descricao, data, cep, endereco, cidade, uf, vagas, categoria } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO events (titulo, descricao, data, cep, endereco, cidade, uf, vagas, categoria, organizador_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [titulo.trim(), descricao, data, cep, endereco, cidade, uf, Number(vagas), categoria, req.user.id]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

// ALTERAR (só o dono)
router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ error });
    if (!(await getOwnedEvent(req, res))) return;
    const { titulo, descricao, data, cep, endereco, cidade, uf, vagas, categoria } = req.body;
    const { rows } = await pool.query(
      `UPDATE events SET titulo=$1, descricao=$2, data=$3, cep=$4, endereco=$5, cidade=$6, uf=$7, vagas=$8, categoria=$9
       WHERE id=$10 RETURNING *`,
      [titulo.trim(), descricao, data, cep, endereco, cidade, uf, Number(vagas), categoria, req.params.id]
    );
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// EXCLUIR (só o dono)
router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!(await getOwnedEvent(req, res))) return;
    await pool.query('DELETE FROM events WHERE id = $1', [req.params.id]);
    res.status(204).end();
  } catch (err) { next(err); }
});

// INSCRITOS (só o dono)
router.get('/:id/registrations', requireAuth, async (req, res, next) => {
  try {
    if (!(await getOwnedEvent(req, res))) return;
    const { rows } = await pool.query(
      `SELECT u.id, u.nome, u.email, r.criado_em
       FROM registrations r JOIN users u ON u.id = r.user_id
       WHERE r.event_id = $1 ORDER BY r.criado_em`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) { next(err); }
});

// INSCREVER-SE (controla vagas dentro de uma transação)
router.post('/:id/register', requireAuth, async (req, res, next) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const ev = await client.query('SELECT id, vagas FROM events WHERE id = $1 FOR UPDATE', [req.params.id]);
    if (!ev.rows[0]) { await client.query('ROLLBACK'); return res.status(404).json({ error: 'Evento não encontrado' }); }
    const count = await client.query('SELECT COUNT(*)::int AS n FROM registrations WHERE event_id = $1', [req.params.id]);
    if (count.rows[0].n >= ev.rows[0].vagas) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'Evento lotado' });
    }
    await client.query('INSERT INTO registrations (user_id, event_id) VALUES ($1, $2)', [req.user.id, req.params.id]);
    await client.query('COMMIT');
    res.status(201).json({ message: 'Inscrição realizada' });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    if (err.code === '23505') return res.status(409).json({ error: 'Você já está inscrito' });
    next(err);
  } finally {
    client.release();
  }
});

// CANCELAR INSCRIÇÃO
router.delete('/:id/register', requireAuth, async (req, res, next) => {
  try {
    await pool.query('DELETE FROM registrations WHERE user_id = $1 AND event_id = $2', [req.user.id, req.params.id]);
    res.status(204).end();
  } catch (err) { next(err); }
});

export default router;
