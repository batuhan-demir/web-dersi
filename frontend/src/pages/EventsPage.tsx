import { useEffect, useState } from "react";
import { CATEGORIES, type CampusEvent, type Category } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEvents, type EventQuery } from "../api/event-service";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

interface EventsResult {
  key: string;
  events: CampusEvent[];
  error: string;
}

function EventsPage() {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [result, setResult] = useState<EventsResult | null>(null);

  const search = searchText.trim();
  const key = `${search}|${category}`;

  useEffect(() => {
    let active = true;
    const params: EventQuery = {};

    if (search) {
      params.search = search;
    }

    if (category) {
      params.category = category;
    }

    getEvents(params)
      .then((events) => {
        if (active) {
          setResult({ key, events, error: "" });
        }
      })
      .catch((err) => {
        if (active) {
          setResult({ key, events: [], error: getErrorMessage(err) });
        }
      });

    return () => {
      active = false;
    };
  }, [key, search, category]);

  const loading = result === null || result.key !== key;
  const filtered = search !== "" || category !== "";

  return (
    <>
      <h2 className="bolum-baslik">Etkinlikler</h2>
      <EventFilter
        searchText={searchText}
        category={category}
        categories={CATEGORIES}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />
      {loading && <p className="sonuc">Yükleniyor…</p>}
      {!loading && result.error && (
        <p className="mesaj mesaj--hata" role="alert">
          {result.error}
        </p>
      )}
      {!loading && !result.error && result.events.length > 0 && (
        <p className="sonuc">{result.events.length} etkinlik listeleniyor.</p>
      )}
      {!loading && !result.error && (
        <EventList
          events={result.events}
          emptyText={filtered ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."}
        />
      )}
    </>
  );
}

export default EventsPage;
