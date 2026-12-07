
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from '../api';
import EventCard from '../components/EventCard';

export default function MyEvents() {
  const [data, setData] = useState({ criados: [], inscritos: [] });
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/me/events')
      .then((response) => {
        setData(response.data);
        setErro('');
      })
      .catch((error) => {
        setErro(errorMessage(error));
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="my-events-page">
      <section className="my-events-header">
        <div>
          <span className="section-eyebrow">MEU ESPAÇO</span>
          <h1>Meus eventos</h1>
          <p>
            Gerencie seus eventos e acompanhe suas participações.
          </p>
        </div>

        <Link to="/events/new" className="my-events-create">
          <span>＋</span> Criar evento
        </Link>
      </section>

      {erro && <p className="error">{erro}</p>}

      {loading ? (
        <div className="my-events-loading">
          <div className="loading-spinner" />
          <p>Carregando seus eventos...</p>
        </div>
      ) : (
        <>
          <section className="my-events-stats">
            <div className="my-events-stat">
              <span className="stat-icon">✦</span>
              <div>
                <small>Eventos criados</small>
                <strong>{data.criados.length}</strong>
              </div>
            </div>

            <div className="my-events-stat">
              <span className="stat-icon">✓</span>
              <div>
                <small>Minhas inscrições</small>
                <strong>{data.inscritos.length}</strong>
              </div>
            </div>

            <div className="my-events-stat">
              <span className="stat-icon">◈</span>
              <div>
                <small>Total de atividades</small>
                <strong>
                  {data.criados.length + data.inscritos.length}
                </strong>
              </div>
            </div>
          </section>

          <section className="my-events-section">
            <div className="my-events-section-heading">
              <div>
                <span className="section-eyebrow">ORGANIZAÇÃO</span>
                <h2>Criados por mim</h2>
                <p>Eventos que você está organizando.</p>
              </div>

              <span className="my-events-count">
                {data.criados.length} eventos
              </span>
            </div>

            {data.criados.length === 0 ? (
              <div className="my-events-empty">
                <span className="empty-icon">✦</span>
                <h3>Você ainda não criou eventos</h3>
                <p>
                  Que tal organizar seu primeiro evento e reunir pessoas?
                </p>
                <Link to="/events/new" className="btn">
                  Criar meu primeiro evento
                </Link>
              </div>
            ) : (
              <div className="grid">
                {data.criados.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </section>

          <section className="my-events-section">
            <div className="my-events-section-heading">
              <div>
                <span className="section-eyebrow">PARTICIPAÇÃO</span>
                <h2>Minhas inscrições</h2>
                <p>Eventos nos quais você confirmou presença.</p>
              </div>

              <span className="my-events-count">
                {data.inscritos.length} inscrições
              </span>
            </div>

            {data.inscritos.length === 0 ? (
              <div className="my-events-empty">
                <span className="empty-icon">◎</span>
                <h3>Nenhuma inscrição por enquanto</h3>
                <p>
                  Explore os eventos disponíveis e encontre sua próxima experiência.
                </p>
                <Link to="/" className="btn">
                  Explorar eventos
                </Link>
              </div>
            ) : (
              <div className="grid">
                {data.inscritos.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
