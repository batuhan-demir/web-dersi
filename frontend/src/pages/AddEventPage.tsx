import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { EventFormData } from "../types/event-form";
import { getErrorMessage } from "../api/client";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";

const emptyForm: EventFormData = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  capacity: "",
  description: "",
};

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(data: EventFormData) {
    setSubmitting(true);
    setError("");

    try {
      await addEvent(data);
      navigate("/admin");
    } catch (err) {
      setError(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Ekle</h2>
      <EventForm
        initialData={emptyForm}
        submitText="Kaydet"
        submitting={submitting}
        errorMessage={error}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default AddEventPage;
