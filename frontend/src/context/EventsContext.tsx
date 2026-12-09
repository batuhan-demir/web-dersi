import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CampusEvent } from "../types/campus-event";
import type { EventFormData } from "../types/event-form";
import { getErrorMessage } from "../api/client";
import * as eventService from "../api/event-service";
import { toEventPayload } from "../utils/event-payload";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<CampusEvent>;
  updateEvent: (id: string, data: EventFormData) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    eventService
      .getEvents()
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

  async function addEvent(data: EventFormData) {
    const created = await eventService.createEvent(toEventPayload(data));

    setEvents((prev) => [...prev, created]);

    return created;
  }

  async function updateEvent(id: string, data: EventFormData) {
    const updated = await eventService.updateEvent(id, toEventPayload(data));

    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));

    return updated;
  }

  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useEvents(): EventsContextValue {
  const value = useContext(EventsContext);

  if (value === null) {
    throw new Error("useEvents yalnız EventsProvider içinde kullanılabilir.");
  }

  return value;
}
