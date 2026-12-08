import Link from "next/link";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { formatEventDate } from "@/lib/events";

export const dynamic = "force-dynamic";

// The organizer's page for one event. The URL looks like /events/k3f9a2c1.
export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = readDb().events.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <>
      <Link href="/">← All events</Link>
      <h1 style={{ marginTop: 12 }}>{event.name}</h1>
      <p className="muted">
        {formatEventDate(event.date)}
        {event.location && ` · ${event.location}`}
      </p>

      <section className="card">
        <h2>Event details</h2>
        <p>
          <strong>When:</strong> {formatEventDate(event.date)}
        </p>
        <p>
          <strong>Where:</strong> {event.location || <span className="muted">Not set</span>}
        </p>
      </section>
    </>
  );
}
