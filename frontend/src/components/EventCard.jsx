
import { Link } from 'react-router-dom';

export const formatDate = (iso) =>
  new Date(iso).toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

export default function EventCard({ event }) {
  const vagas = Number(event.vagas || 0);
  const inscritos = Number(event.inscritos || 0);
  const percentual = vagas > 0
    ? Math.min((inscritos / vagas) * 100, 100)
    : 0;

  return (
    <Link to={`/events/${event.id}`} className="event-card">
      <div className="event-card-top">
        <span className="event-category">
          {event.categoria || 'Outros'}
        </span>

        <span className="event-card-arrow">↗</span>
      </div>

      <div className="event-card-content">
        <h3>{event.titulo}</h3>

        <div className="event-info">
          <span>◷</span>
          <p>{formatDate(event.data)}</p>
        </div>

        {event.cidade && (
          <div className="event-info">
            <span>⌖</span>
            <p>
              {event.cidade}
              {event.uf ? ` - ${event.uf}` : ''}
            </p>
          </div>
        )}
      </div>

      {event.inscritos !== undefined && (
        <div className="event-card-footer">
          <div className="event-spots">
            <span>Inscrições</span>
            <strong>{inscritos}/{vagas} vagas</strong>
          </div>

          <div className="event-progress">
            <div
              className="event-progress-fill"
              style={{ width: `${percentual}%` }}
            />
          </div>
        </div>
      )}
    </Link>
  );
}
