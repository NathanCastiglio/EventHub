
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, buscarClima, errorMessage } from '../api';
import { useAuth } from '../AuthContext';
import { formatDate } from '../components/EventCard';

export default function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [inscrito, setInscrito] = useState(false);
  const [inscritos, setInscritos] = useState([]);
  const [clima, setClima] = useState(undefined);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    try {
      const { data } = await api.get(`/events/${id}`);
      setEvent(data);

      if (user) {
        const me = await api.get('/me/events');

        setInscrito(
          me.data.inscritos.some((e) => e.id === data.id)
        );

        if (data.organizador_id === user.id) {
          const lista = await api.get(`/events/${id}/registrations`);
          setInscritos(lista.data);
        }
      }
    } catch (err) {
      setErro(errorMessage(err));
    }
  }, [id, user]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  useEffect(() => {
    if (event?.cidade) {
      buscarClima(event.cidade, event.data).then(setClima);
    } else {
      setClima(null);
    }
  }, [event?.cidade, event?.data]);

  async function toggleInscricao() {
    setErro('');

    try {
      if (inscrito) {
        await api.delete(`/events/${id}/register`);
      } else {
        await api.post(`/events/${id}/register`);
      }

      await carregar();
    } catch (err) {
      setErro(errorMessage(err));
    }
  }

  async function excluir() {
    if (!window.confirm('Excluir este evento? Esta ação não pode ser desfeita.')) {
      return;
    }

    try {
      await api.delete(`/events/${id}`);
      navigate('/me');
    } catch (err) {
      setErro(errorMessage(err));
    }
  }

  if (!event) {
    return erro
      ? <p className="error">{erro}</p>
      : <p className="muted">Carregando evento...</p>;
  }

  const dono = user && user.id === event.organizador_id;
  const lotado = event.inscritos >= event.vagas;
  const percentual = event.vagas > 0
    ? Math.min((event.inscritos / event.vagas) * 100, 100)
    : 0;

  return (
    <main className="event-detail-page">
      <Link to="/" className="detail-back">
        ← Voltar para eventos
      </Link>

      <div className="detail-layout">
        <article className="detail-main">
          <div className="detail-cover">
            <div className="detail-cover-decoration detail-decoration-one" />
            <div className="detail-cover-decoration detail-decoration-two" />

            <div className="detail-cover-content">
              <span className="detail-cover-label">
                EVENTHUB EXPERIENCE
              </span>

              <span className="detail-cover-symbol">E</span>
              <p>Conectando pessoas e experiências.</p>
            </div>
          </div>

          <div className="detail-content">
            <div className="detail-category">
              {event.categoria || 'Outros'}
            </div>

            <h1>{event.titulo}</h1>

            <p className="detail-organizer">
              Organizado por <strong>{event.organizador_nome}</strong>
            </p>

            {erro && <p className="error">{erro}</p>}

            <div className="detail-divider" />

            <section className="detail-section">
              <h2>Sobre o evento</h2>

              <p className="detail-description">
                {event.descricao || 'Nenhuma descrição foi adicionada para este evento.'}
              </p>
            </section>

            <section className="detail-section">
              <h2>Informações do evento</h2>

              <div className="detail-information-grid">
                <div className="detail-information">
                  <span className="detail-information-icon">◷</span>
                  <div>
                    <small>Data e horário</small>
                    <strong>{formatDate(event.data)}</strong>
                  </div>
                </div>

                <div className="detail-information">
                  <span className="detail-information-icon">⌖</span>
                  <div>
                    <small>Localização</small>
                    <strong>
                      {event.cidade || 'Não informado'}
                      {event.uf ? ` - ${event.uf}` : ''}
                    </strong>
                  </div>
                </div>

                <div className="detail-information">
                  <span className="detail-information-icon">⌂</span>
                  <div>
                    <small>Endereço</small>
                    <strong>{event.endereco || 'Não informado'}</strong>
                  </div>
                </div>

                <div className="detail-information">
                  <span className="detail-information-icon">♙</span>
                  <div>
                    <small>CEP</small>
                    <strong>{event.cep || 'Não informado'}</strong>
                  </div>
                </div>
              </div>
            </section>

            <section className="detail-weather">
              <div className="weather-heading">
                <span className="weather-icon">☀</span>
                <div>
                  <h2>Previsão do tempo</h2>
                  <p>Informações meteorológicas via Open-Meteo</p>
                </div>
              </div>

              {clima === undefined && (
                <p className="muted">Consultando previsão...</p>
              )}

              {clima === null && (
                <p className="muted">
                  Previsão indisponível para esta data ou localização.
                  A consulta está limitada a aproximadamente 16 dias.
                </p>
              )}

              {clima && (
                <div className="weather-result">
                  <div>
                    <small>Temperatura mínima e máxima</small>
                    <strong>{clima.min}°C a {clima.max}°C</strong>
                  </div>

                  <div>
                    <small>Chance de chuva</small>
                    <strong>{clima.chuva}%</strong>
                  </div>
                </div>
              )}
            </section>
          </div>
        </article>

        <aside className="detail-sidebar">
          <div className="detail-action-card">
            <span className="sidebar-eyebrow">PARTICIPE</span>
            <h2>Faça parte dessa experiência</h2>
            <p>Garanta sua participação neste evento.</p>

            <div className="sidebar-vacancies">
              <div className="vacancies-heading">
                <span>Vagas preenchidas</span>
                <strong>{event.inscritos}/{event.vagas}</strong>
              </div>

              <div className="event-progress">
                <div
                  className="event-progress-fill"
                  style={{ width: `${percentual}%` }}
                />
              </div>

              <small>
                {lotado
                  ? 'Todas as vagas foram preenchidas.'
                  : `${Math.max(event.vagas - event.inscritos, 0)} vagas disponíveis`}
              </small>
            </div>

            <div className="detail-sidebar-actions">
              {!user && (
                <Link className="btn detail-primary-button" to="/login">
                  Entrar para se inscrever
                </Link>
              )}

              {user && !dono && (
                <button
                  className={`btn detail-primary-button ${inscrito ? 'secondary' : ''}`}
                  onClick={toggleInscricao}
                  disabled={!inscrito && lotado}
                >
                  {inscrito
                    ? 'Cancelar inscrição'
                    : lotado
                      ? 'Evento lotado'
                      : 'Inscrever-se agora'}
                </button>
              )}

              {dono && (
                <>
                  <Link className="btn detail-primary-button" to={`/events/${id}/edit`}>
                    Editar evento
                  </Link>

                  <button className="btn danger" onClick={excluir}>
                    Excluir evento
                  </button>
                </>
              )}
            </div>

            {inscrito && !dono && (
              <p className="detail-success">
                ✓ Você está inscrito neste evento!
              </p>
            )}
          </div>

          {dono && (
            <div className="detail-action-card detail-attendees">
              <span className="sidebar-eyebrow">PARTICIPANTES</span>
              <h2>Inscritos ({inscritos.length})</h2>

              {inscritos.length === 0 ? (
                <p className="muted">
                  Ninguém se inscreveu ainda.
                </p>
              ) : (
                <ul>
                  {inscritos.map((i) => (
                    <li key={i.id}>
                      <div className="attendee-avatar">
                        {i.nome?.charAt(0).toUpperCase()}
                      </div>

                      <div className="attendee-info">
                        <strong>{i.nome}</strong>
                        <span>{i.email}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
