import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { apiToInputDate, formatDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
  canEdit: boolean;
}

function EventDetail({ event, canEdit }: EventDetailProps) {
  return (
    <article className="detay">
      <div className="bilgi">
        <h2>Etkinlik Künyesi</h2>
        <dl className="kunye">
          <dt>Tarih</dt>
          <dd>
            <time dateTime={`${apiToInputDate(event.date)}T${event.time}`}>
              {formatDate(event.date)}, {event.time}
            </time>
          </dd>
          <dt>Yer</dt>
          <dd>{event.location}</dd>
          <dt>Kategori</dt>
          <dd>{event.category}</dd>
          <dt>Kontenjan</dt>
          <dd>{event.capacity} kişi</dd>
        </dl>
        <h2>Açıklama</h2>
        <p>{event.description}</p>
        <p className="butonlar">
          <Link className="buton buton--ikincil" to="/events">
            ← Listeye dön
          </Link>
          {canEdit && (
            <Link className="buton" to={`/admin/${event._id}/edit`}>
              Bu etkinliği güncelle
            </Link>
          )}
        </p>
      </div>
    </article>
  );
}

export default EventDetail;
