"use client";

import { useState, type FormEvent } from "react";
import { demoCheckIn } from "@/lib/demo-store";
import { formatEventDate } from "@/lib/events";
import { NotInThisBrowser } from "./NotInThisBrowser";
import { demoStorage, notifyDemoChange, useDemoDb } from "./useDemoDb";

type Outcome =
  | { status: "idle" }
  | { status: "checked-in" | "already-checked-in"; name: string }
  | { status: "error"; error: string };

// Demo-mode check-in page: same screens as app/events/[id]/checkin, saved to the browser.
export function DemoCheckInPage({ id }: { id: string }) {
  const db = useDemoDb();
  const [outcome, setOutcome] = useState<Outcome>({ status: "idle" });

  if (!db) return <p className="muted">Loading…</p>;
  const event = db.events.find((e) => e.id === id);
  if (!event) return <NotInThisBrowser />;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = demoCheckIn(demoStorage(), id, {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
    });
    if (result.status === "not-found") return setOutcome({ status: "error", error: "This event doesn't exist anymore." });
    if (result.status === "invalid") return setOutcome({ status: "error", error: result.error });
    notifyDemoChange();
    setOutcome({ status: result.status, name: result.attendee.name });
  }

  return (
    <section className="card">
      <p className="muted" style={{ margin: 0 }}>Checking in to</p>
      <h1>{event.name}</h1>
      <p className="muted">
        {formatEventDate(event.date)}
        {event.location && ` · ${event.location}`}
      </p>

      {outcome.status === "checked-in" ? (
        <div className="message message-success">
          <p style={{ fontSize: "1.3rem", margin: "0 0 4px" }}>You&apos;re checked in, {outcome.name}! 👍</p>
          <p style={{ margin: 0, fontWeight: 400 }}>Gig &apos;em. Switch back to the event tab to see your name.</p>
        </div>
      ) : outcome.status === "already-checked-in" ? (
        <div className="message message-success">
          <p style={{ fontSize: "1.3rem", margin: "0 0 4px" }}>You&apos;re already checked in, {outcome.name}.</p>
          <p style={{ margin: 0, fontWeight: 400 }}>No need to do it twice. Enjoy the event!</p>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <label>
            Your name
            <input name="name" required maxLength={100} autoComplete="name" placeholder="Reveille Smith" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@tamu.edu" />
          </label>
          {outcome.status === "error" && <p className="message message-error">{outcome.error}</p>}
          <button type="submit">Check in</button>
        </form>
      )}
    </section>
  );
}
