import Link from "next/link";
import { readDb } from "@/lib/db";
import { formatEventDate } from "@/lib/events";
import { CreateEventForm } from "./CreateEventForm";
import { isDemoMode } from "@/lib/demo-mode";
import { DemoHome } from "./_demo/DemoHome";

// Always read fresh data (don't cache this page at build time).
export const dynamic = "force-dynamic";

export default function HomePage() {
  if (isDemoMode()) return <DemoHome />; // demo: data lives in the browser
  const { events, attendees } = readDb();
  const newestFirst = [...events].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <>
      <h1>Aggie Check-in</h1>
      <p className="muted">Create an event, put the QR code on screen, and watch people check in.</p>

      <section className="card">
        <h2>Create an event</h2>
        <CreateEventForm />
      </section>

      <section className="card">
        <h2>Your events</h2>
        {newestFirst.length === 0 ? (
          <p className="muted">No events yet. Create one above!</p>
        ) : (
          <ul className="event-list">
            {newestFirst.map((event) => {
              const count = attendees.filter((a) => a.eventId === event.id).length;
              return (
                <li key={event.id}>
                  <Link href={`/events/${event.id}`}>{event.name}</Link>
                  <div className="muted">
                    {formatEventDate(event.date)}
                    {event.location && ` · ${event.location}`} · {count} checked in
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
