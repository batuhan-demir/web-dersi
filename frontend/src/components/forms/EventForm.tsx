import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CATEGORIES } from "../../types/campus-event";
import type { EventFormData, EventFormErrors } from "../../types/event-form";
import { validateEvent } from "../../utils/validate-event";

interface EventFormProps {
  initialData: EventFormData;
  submitText: string;
  submitting: boolean;
  errorMessage: string;
  onSubmit: (data: EventFormData) => void;
}

function EventForm({ initialData, submitText, submitting, errorMessage, onSubmit }: EventFormProps) {
  const [data, setData] = useState<EventFormData>(initialData);
  const [errors, setErrors] = useState<EventFormErrors>({});
  const inFlight = useRef(false);

  useEffect(() => {
    if (!submitting) {
      inFlight.current = false;
    }
  }, [submitting]);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submitting || inFlight.current) {
      return;
    }

    const found = validateEvent(data);
    setErrors(found);

    if (Object.keys(found).length === 0) {
      inFlight.current = true;
      onSubmit(data);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {errorMessage && (
        <p className="mesaj mesaj--hata" role="alert">
          {errorMessage}
        </p>
      )}
      <p>
        <label htmlFor="title">Etkinlik Adı</label>
        <input
          type="text"
          id="title"
          name="title"
          maxLength={80}
          placeholder="Örn. Kariyer Günleri 2026"
          value={data.title}
          onChange={handleChange}
          aria-invalid={errors.title ? true : undefined}
        />
        <span className="hata-metni">{errors.title}</span>
      </p>
      <p>
        <label htmlFor="category">Kategori</label>
        <select
          id="category"
          name="category"
          value={data.category}
          onChange={handleChange}
          aria-invalid={errors.category ? true : undefined}
        >
          <option value="">Seçiniz</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="hata-metni">{errors.category}</span>
      </p>
      <p>
        <label htmlFor="date">Tarih</label>
        <input
          type="date"
          id="date"
          name="date"
          value={data.date}
          onChange={handleChange}
          aria-invalid={errors.date ? true : undefined}
        />
        <span className="hata-metni">{errors.date}</span>
      </p>
      <p>
        <label htmlFor="time">Saat</label>
        <input
          type="time"
          id="time"
          name="time"
          value={data.time}
          onChange={handleChange}
          aria-invalid={errors.time ? true : undefined}
        />
        <span className="hata-metni">{errors.time}</span>
      </p>
      <p>
        <label htmlFor="location">Yer</label>
        <input
          type="text"
          id="location"
          name="location"
          maxLength={80}
          placeholder="Örn. A Blok Konferans Salonu"
          value={data.location}
          onChange={handleChange}
          aria-invalid={errors.location ? true : undefined}
        />
        <span className="hata-metni">{errors.location}</span>
      </p>
      <p>
        <label htmlFor="capacity">Kontenjan</label>
        <input
          type="number"
          id="capacity"
          name="capacity"
          min={1}
          max={1000}
          step={1}
          value={data.capacity}
          onChange={handleChange}
          aria-invalid={errors.capacity ? true : undefined}
        />
        <span className="hata-metni">{errors.capacity}</span>
      </p>
      <p>
        <label htmlFor="description">Açıklama</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          value={data.description}
          onChange={handleChange}
          aria-invalid={errors.description ? true : undefined}
        />
        <span className="hata-metni">{errors.description}</span>
      </p>
      <p>
        <button type="submit" disabled={submitting}>
          {submitting ? "Gönderiliyor…" : submitText}
        </button>
      </p>
    </form>
  );
}

export default EventForm;
