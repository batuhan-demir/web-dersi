import { client } from "./client";
import type { CampusEvent } from "../types/campus-event";
import type { EventPayload } from "../types/event-form";

export interface EventQuery {
  search?: string;
  category?: string;
}

function assertEvent(data: unknown): CampusEvent {
  if (!data || typeof data !== "object" || typeof (data as CampusEvent)._id !== "string") {
    throw new Error("Unexpected response");
  }

  return data as CampusEvent;
}

function assertList(data: unknown): CampusEvent[] {
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response");
  }

  return data.map(assertEvent);
}

export async function getEvents(params: EventQuery = {}): Promise<CampusEvent[]> {
  const { data } = await client.get("/events", { params });

  return assertList(data);
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const { data } = await client.get("/events/upcoming");

  return assertList(data);
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const { data } = await client.get(`/events/${id}`);

  return assertEvent(data);
}

export async function createEvent(payload: EventPayload): Promise<CampusEvent> {
  const { data } = await client.post("/events", payload);

  return assertEvent(data);
}

export async function updateEvent(id: string, payload: EventPayload): Promise<CampusEvent> {
  const { data } = await client.patch(`/events/${id}`, payload);

  return assertEvent(data);
}

export async function deleteEvent(id: string): Promise<void> {
  await client.delete(`/events/${id}`);
}
