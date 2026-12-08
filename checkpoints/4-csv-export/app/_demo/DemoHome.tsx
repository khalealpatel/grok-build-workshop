"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createDemoEvent } from "@/lib/demo-store";
import { formatEventDate } from "@/lib/events";
import { demoStorage, notifyDemoChange, useDemoDb } from "./useDemoDb";

// Demo-mode home page: same layout as app/page.tsx, saved to the browser.
export function DemoHome() {
  const db = useDemoDb();
  const router = useRouter();
  const [error, setError] = useState<string>();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = createDemoEvent(demoStorage(), {
      name: String(form.get("name") ?? ""),
      date: String(form.get("date") ?? ""),
      location: String(form.get("location") ?? ""),
    });
    if (!result.ok) return setError(result.error);
    notifyDemoChange();
    router.push(`/events/${result.event.id}`);
  }

  const newestFirst = db ? [...db.events].sort((a, b) => b.createdAt.localeCompare(a.createdAt)) : [];

  return (
    <>
      <h1>Aggie Check-in</h1>
      <p className="muted">Create an event, put the QR code on screen, and watch people check in.</p>

      <section className="card">
        <h2>Create an event</h2>
        <form onSubmit={onSubmit}>
          <label>
            Event name
            <input name="name" required maxLength={100} placeholder="Aggie Robotics Kickoff" />
          </label>
          <label>
            Date
            <input name="date" type="date" required />
          </label>
          <label>
            <span>
              Location <span className="muted">(optional)</span>
            </span>
            <input name="location" maxLength={100} placeholder="Zachry 102" />
          </label>
          {error && <p className="message message-error">{error}</p>}
          <button type="submit">Create event</button>
        </form>
      </section>

      <section className="card">
        <h2>Your events</h2>
        {!db ? (
          <p className="muted">Loading…</p>
        ) : newestFirst.length === 0 ? (
          <p className="muted">No events yet. Create one above!</p>
        ) : (
          <ul className="event-list">
            {newestFirst.map((event) => {
              const count = db.attendees.filter((a) => a.eventId === event.id).length;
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
