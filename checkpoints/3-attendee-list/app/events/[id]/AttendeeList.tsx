"use client";

import { useEffect, useState } from "react";

type PublicAttendee = { name: string; checkedInAt: string };

const REFRESH_EVERY_MS = 3000;

// Shows who has checked in and asks the server for updates every 3 seconds.
// Emails are left out on purpose: this list often ends up on a projector.
export function AttendeeList({
  eventId,
  initialAttendees,
}: {
  eventId: string;
  initialAttendees: PublicAttendee[];
}) {
  const [attendees, setAttendees] = useState(initialAttendees);

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const res = await fetch(`/api/events/${eventId}/attendees`, { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { attendees: PublicAttendee[] };
        if (!cancelled) setAttendees(data.attendees);
      } catch {
        // Wi-Fi hiccup: keep showing what we have and try again next time.
      }
    }

    const timer = setInterval(refresh, REFRESH_EVERY_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [eventId]);

  const newestFirst = [...attendees].sort((a, b) => b.checkedInAt.localeCompare(a.checkedInAt));

  return (
    <div aria-live="polite">
      <h2>
        {attendees.length} checked in <span className="muted" style={{ fontSize: "0.85rem", fontWeight: 400 }}>· updates live</span>
      </h2>
      {newestFirst.length === 0 ? (
        <p className="muted">Nobody yet. Scan the QR code to be the first!</p>
      ) : (
        <ul className="event-list">
          {newestFirst.map((a) => (
            <li key={`${a.name}-${a.checkedInAt}`}>
              <strong>{a.name}</strong>{" "}
              <time className="muted" dateTime={a.checkedInAt} suppressHydrationWarning>
                {new Date(a.checkedInAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
              </time>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
