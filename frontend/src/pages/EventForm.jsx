import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, buscarCep, errorMessage } from '../api';
import { CATEGORIAS } from './EventList';

const vazio = {
  titulo: '',
  descricao: '',
  data: '',
  cep: '',
  endereco: '',
  cidade: '',
  uf: '',
  vagas: 50,
  categoria: ''
};

// ISO -> valor aceito pelo input datetime-local (fuso local)
const toLocalInput = (iso) => {
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

export default function EventForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(vazio);
  const [erro, setErro] = useState('');
  const [cepMsg, setCepMsg] = useState('');

  useEffect(() => {
    if (!id) return;

    api.get(`/events/${id}`)
      .then(({ data }) => {
        setForm({
          ...vazio,
          ...data,
          data: toLocalInput(data.data),
          descricao: data.descricao || '',
          categoria: data.categoria || ''
        });
      })
      .catch((err) => setErro(errorMessage(err)));
  }, [id]);

  const set = (campo) => (e) => {
    setForm((formAtual) => ({
      ...formAtual,
      [campo]: e.target.value
    }));
  };

  async function handleCepBlur() {
    setCepMsg('');

    if (form.cep.replace(/\D/g, '').length !== 8) return;

    try {
      const dados = await buscarCep(form.cep);

      if (!dados) {
        setCepMsg('CEP não encontrado');
        return;
      }

      setForm((f) => ({
        ...f,
        endereco: `${dados.logradouro}${dados.bairro ? ', ' + dados.bairro : ''}`,
        cidade: dados.localidade,
        uf: dados.uf
      }));

      setCepMsg('✓ Endereço preenchido pelo ViaCEP');
    } catch {
      setCepMsg('Não foi possível consultar o CEP');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    const payload = {
      ...form,
      data: new Date(form.data).toISOString(),
      vagas: Number(form.vagas)
    };

    try {
      const { data } = id
        ? await api.put(`/events/${id}`, payload)
        : await api.post('/events', payload);

      navigate(`/events/${data.id}`);
    } catch (err) {
      setErro(errorMessage(err));
    }
  }

  return (
    <main className="event-form-page">
      <div className="event-form-container">

        <header className="event-form-header">
          <span className="section-eyebrow">
            {id ? 'GERENCIE SEU EVENTO' : 'COMPARTILHE UMA EXPERIÊNCIA'}
          </span>

          <h1>{id ? 'Editar evento' : 'Criar novo evento'}</h1>

          <p>
            {id
              ? 'Atualize as informações do seu evento.'
              : 'Preencha os dados abaixo e convide pessoas para participar.'}
          </p>
        </header>

        <form className="event-form" onSubmit={handleSubmit}>

          {erro && <p className="error">{erro}</p>}

          <section className="event-form-section">
            <div className="event-form-section-heading">
              <span className="event-form-icon">✦</span>
              <div>
                <h2>Sobre o evento</h2>
                <p>Apresente sua experiência aos participantes.</p>
              </div>
            </div>

            <label>
              Título do evento
              <input
                type="text"
                placeholder="Ex: Workshop de Tecnologia"
                value={form.titulo}
                onChange={set('titulo')}
                required
              />
            </label>

            <label>
              Descrição
              <textarea
                rows={5}
                placeholder="Conte um pouco sobre o que acontecerá no evento..."
                value={form.descricao}
                onChange={set('descricao')}
              />
            </label>

            <label>
              Categoria
              <select
                value={form.categoria}
                onChange={set('categoria')}
              >
                <option value="">Selecione uma categoria</option>
                {CATEGORIAS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
          </section>

          <section className="event-form-section">
            <div className="event-form-section-heading">
              <span className="event-form-icon">◷</span>
              <div>
                <h2>Data e participantes</h2>
                <p>Defina quando acontecerá e quantas pessoas poderão participar.</p>
              </div>
            </div>

            <div className="event-form-grid">
              <label>
                Data e horário
                <input
                  type="datetime-local"
                  value={form.data}
                  onChange={set('data')}
                  required
                />
              </label>

              <label>
                Quantidade de vagas
                <input
                  type="number"
                  min={1}
                  value={form.vagas}
                  onChange={set('vagas')}
                  required
                />
              </label>
            </div>
          </section>

          <section className="event-form-section">
            <div className="event-form-section-heading">
              <span className="event-form-icon">⌖</span>
              <div>
                <h2>Localização</h2>
                <p>Informe onde o evento será realizado.</p>
              </div>
            </div>

            <label>
              CEP
              <input
                type="text"
                placeholder="00000-000"
                value={form.cep}
                onChange={set('cep')}
                onBlur={handleCepBlur}
                maxLength={9}
              />
              <small className="event-form-hint">
                Preencha o CEP para buscar o endereço automaticamente.
              </small>
            </label>

            {cepMsg && (
              <p className="event-form-cep-message">{cepMsg}</p>
            )}

            <label>
              Endereço
              <input
                type="text"
                placeholder="Rua, avenida, número..."
                value={form.endereco}
                onChange={set('endereco')}
              />
            </label>

            <div className="event-form-grid location-grid">
              <label>
                Cidade
                <input
                  type="text"
                  placeholder="Cidade"
                  value={form.cidade}
                  onChange={set('cidade')}
                />
              </label>

              <label>
                Estado (UF)
                <input
                  type="text"
                  placeholder="RS"
                  value={form.uf}
                  onChange={set('uf')}
                  maxLength={2}
                />
              </label>
            </div>
          </section>

          <footer className="event-form-footer">
            <button
              type="button"
              className="event-form-cancel"
              onClick={() => navigate(-1)}
            >
              Cancelar
            </button>

            <button type="submit" className="event-form-submit">
              {id ? 'Salvar alterações' : 'Publicar evento'}
              <span>→</span>
            </button>
          </footer>

        </form>
      </div>
    </main>
  );
}