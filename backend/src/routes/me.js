import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../auth.js';

const router = Router();

router.get('/events', requireAuth, async (req, res, next) => {
  try {
    const criados = await pool.query(
      `SELECT e.*, COUNT(r.id)::int AS inscritos
       FROM events e LEFT JOIN registrations r ON r.event_id = e.id
       WHERE e.organizador_id = $1 GROUP BY e.id ORDER BY e.data`,
      [req.user.id]
    );
    const inscritos = await pool.query(
      `SELECT e.*, u.nome AS organizador_nome
       FROM registrations r
       JOIN events e ON e.id = r.event_id
       JOIN users u ON u.id = e.organizador_id
       WHERE r.user_id = $1 ORDER BY e.data`,
      [req.user.id]
    );
    res.json({ criados: criados.rows, inscritos: inscritos.rows });
  } catch (err) { next(err); }
});

export default router;
