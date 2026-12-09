import type { Category } from "../types/campus-event";
import type { EventFormData, EventPayload } from "../types/event-form";
import { inputToApiDate } from "./format-date";

export function toEventPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    date: inputToApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    capacity: Number(data.capacity),
    description: data.description.trim(),
  };
}
