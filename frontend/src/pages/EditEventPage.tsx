import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import type { EventFormData } from "../types/event-form";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { apiToInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

function EditEventPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let active = true;

    getEventById(id)
      .then((found) => {
        if (active) {
          setEvent(found);
        }
      })
      .catch((err) => {
        if (active) {
          setLoadError(getErrorMessage(err));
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
  }, [id]);

  async function handleSubmit(data: EventFormData) {
    setSubmitting(true);
    setSubmitError("");

    try {
      await updateEvent(id, data);
      navigate("/admin");
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="sonuc">Yükleniyor…</p>;
  }

  if (loadError || !event) {
    return (
      <>
        <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
        <p className="mesaj mesaj--hata" role="alert">
          {loadError || "Kayıt bulunamadı."}
        </p>
      </>
    );
  }

  if (!user || user._id !== event.owner) {
    return (
      <>
        <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
        <p className="mesaj mesaj--hata" role="alert">
          Bu etkinlik size ait değil.
        </p>
      </>
    );
  }

  const initialData: EventFormData = {
    title: event.title,
    category: event.category,
    date: apiToInputDate(event.date),
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
  };

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        key={event._id}
        initialData={initialData}
        submitText="Güncelle"
        submitting={submitting}
        errorMessage={submitError}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default EditEventPage;
