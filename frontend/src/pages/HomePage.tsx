import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";

function HomePage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getUpcomingEvents()
      .then((list) => {
        if (active) {
          setEvents(list);
        }
      })
      .catch((err) => {
        if (active) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>
      {loading && <p className="sonuc">Yükleniyor…</p>}
      {!loading && error && (
        <p className="mesaj mesaj--hata" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && <EventList events={events} />}
      <p>
        <Link className="buton" to="/events">
          Tüm etkinlikleri gör →
        </Link>
      </p>
    </>
  );
}

export default HomePage;
