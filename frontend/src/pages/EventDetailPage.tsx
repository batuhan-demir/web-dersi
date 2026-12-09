import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import { useAuth } from "../context/AuthContext";
import EventDetail from "../components/events/EventDetail";

interface DetailResult {
  id: string;
  event: CampusEvent | null;
  error: string;
}

function EventDetailPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const [result, setResult] = useState<DetailResult | null>(null);

  useEffect(() => {
    let active = true;

    getEventById(id)
      .then((event) => {
        if (active) {
          setResult({ id, event, error: "" });
        }
      })
      .catch((err) => {
        if (active) {
          setResult({ id, event: null, error: getErrorMessage(err) });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (result === null || result.id !== id) {
    return <p className="sonuc">Yükleniyor…</p>;
  }

  if (!result.event) {
    return (
      <>
        <h2 className="bolum-baslik">Etkinlik</h2>
        <p className="mesaj mesaj--hata" role="alert">
          {result.error || "Kayıt bulunamadı."}
        </p>
      </>
    );
  }

  const event = result.event;

  return (
    <>
      <h2 className="bolum-baslik">{event.title}</h2>
      <EventDetail event={event} canEdit={user !== null && user._id === event.owner} />
    </>
  );
}

export default EventDetailPage;
