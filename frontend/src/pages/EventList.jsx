
import { useEffect, useState } from 'react';
import { api, errorMessage } from '../api';
import EventCard from '../components/EventCard';

export const CATEGORIAS = [
  'Acadêmico',
  'Esporte',
  'Música',
  'Tecnologia',
  'Cultura',
  'Outros'
];

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [q, setQ] = useState('');
  const [categoria, setCategoria] = useState('');
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const { data } = await api.get('/events', {
          params: { q, categoria }
        });

        setEvents(data);
        setErro('');
      } catch (err) {
        setErro(errorMessage(err));
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [q, categoria]);

  return (
    <main className="home-page">

      {/* DESTAQUE PRINCIPAL */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            <span className="hero-label-dot"></span>
            DESCUBRA EXPERIÊNCIAS
          </span>

          <h1>
            Seu próximo grande
            <br />
            <span>momento começa aqui.</span>
          </h1>

          <p>
            Descubra eventos, conheça pessoas e participe
            de experiências incríveis. Tudo em um só lugar.
          </p>

          <a href="#eventos" className="hero-button">
            Explorar eventos
            <span>→</span>
          </a>
        </div>

        <div className="hero-decoration">
          <div className="hero-circle hero-circle-one"></div>
          <div className="hero-circle hero-circle-two"></div>
          <div className="hero-orbit">
            <span>✦</span>
          </div>
          <div className="hero-floating-card">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Novas experiências</strong>
              <small>Esperam por você</small>
            </div>
          </div>
        </div>
      </section>

      {/* PESQUISA E CATEGORIAS */}
      <section className="discovery-section" id="eventos">

        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE</span>
            <h2>Encontre seu próximo evento</h2>
            <p>
              Pesquise por eventos ou escolha uma categoria.
            </p>
          </div>
        </div>

        <div className="search-panel">
          <span className="search-icon">⌕</span>

          <input
            type="search"
            placeholder="O que você está procurando?"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Buscar eventos por título ou cidade"
          />

          {q && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setQ('')}
              aria-label="Limpar pesquisa"
            >
              ×
            </button>
          )}
        </div>

        <div className="category-area">
          <span className="category-title">Categorias</span>

          <div className="category-list">
            <button
              type="button"
              className={!categoria ? 'category-chip active' : 'category-chip'}
              onClick={() => setCategoria('')}
            >
              Todos
            </button>

            {CATEGORIAS.map((c) => (
              <button
                type="button"
                key={c}
                className={categoria === c ? 'category-chip active' : 'category-chip'}
                onClick={() => setCategoria(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

      </section>

      {/* LISTAGEM DE EVENTOS */}
      <section className="events-section">

        <div className="events-heading">
          <div>
            <span className="section-eyebrow">AGENDA</span>
            <h2>
              {categoria ? `Eventos de ${categoria}` : 'Eventos disponíveis'}
            </h2>
            <p>Confira o que está acontecendo e participe.</p>
          </div>

          {!loading && (
            <span className="event-counter">
              {events.length} {events.length === 1 ? 'evento' : 'eventos'}
            </span>
          )}
        </div>

        {erro && <p className="error">{erro}</p>}

        {loading ? (
          <div className="events-message">
            <div className="loading-spinner"></div>
            <p>Carregando eventos...</p>
            <span>Estamos buscando as melhores experiências para você.</span>
          </div>
        ) : events.length === 0 ? (
          <div className="events-empty">
            <div className="empty-icon">✦</div>
            <h3>Nenhum evento encontrado</h3>
            <p>
              Tente outra pesquisa ou escolha uma categoria diferente.
            </p>
            <button
              type="button"
              className="hero-button"
              onClick={() => {
                setQ('');
                setCategoria('');
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid">
            {events.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        )}

      </section>

    </main>
  );
}
