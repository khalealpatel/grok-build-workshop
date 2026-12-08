"use client";

import Link from "next/link";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { attendeesToCsv, csvFilename } from "@/lib/csv";
import { formatEventDate } from "@/lib/events";
import { NotInThisBrowser } from "./NotInThisBrowser";
import { useDemoDb } from "./useDemoDb";

// Demo-mode organizer page: same layout as app/events/[id]/page.tsx, but the
// QR code, live list and CSV are all made in the browser.
export function DemoEventPage({ id }: { id: string }) {
  const db = useDemoDb();
  const [url, setUrl] = useState("");
  const [qrSvg, setQrSvg] = useState("");

  useEffect(() => {
    const link = `${window.location.origin}/events/${id}/checkin`;
    setUrl(link);
    QRCode.toString(link, { type: "svg", margin: 1, color: { dark: "#500000" } }).then(setQrSvg);
  }, [id]);

  if (!db) return <p className="muted">Loading…</p>;
  const event = db.events.find((e) => e.id === id);
  if (!event) return <NotInThisBrowser />;

  const attendees = db.attendees.filter((a) => a.eventId === id);
  const newestFirst = [...attendees].sort((a, b) => b.checkedInAt.localeCompare(a.checkedInAt));

  function downloadCsv() {
    if (!event) return;
    // "﻿" tells Excel the file is UTF-8, same as the real export route.
    const blob = new Blob(["﻿" + attendeesToCsv(attendees)], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = csvFilename(event);
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <>
      <Link href="/">← All events</Link>
      <h1 style={{ marginTop: 12 }}>{event.name}</h1>
      <p className="muted">
        {formatEventDate(event.date)}
        {event.location && ` · ${event.location}`}
      </p>

      <section className="card" style={{ textAlign: "center" }}>
        <h2>Scan to check in</h2>
        <div
          style={{ width: "min(320px, 100%)", margin: "0 auto", minHeight: 120 }}
          role="img"
          aria-label={`QR code linking to ${url}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
        <p style={{ wordBreak: "break-all" }}>
          <a href={url} target="_blank" rel="noopener">
            {url}
          </a>
        </p>
        <p className="muted" style={{ fontSize: "0.9rem" }}>
          Demo: check-in only works in this browser, because that&apos;s where the event is saved.
          Open the link in a new tab, check in, and watch the list below update.
        </p>
      </section>

      <section className="card">
        <div aria-live="polite">
          <h2>
            {attendees.length} checked in{" "}
            <span className="muted" style={{ fontSize: "0.85rem", fontWeight: 400 }}>
              · updates live
            </span>
          </h2>
          {newestFirst.length === 0 ? (
            <p className="muted">Nobody yet. Open the check-in link to be the first!</p>
          ) : (
            <ul className="event-list">
              {newestFirst.map((a) => (
                <li key={a.id}>
                  <strong>{a.name}</strong>{" "}
                  <time className="muted" dateTime={a.checkedInAt}>
                    {new Date(a.checkedInAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p style={{ marginTop: 16 }}>
          <button type="button" className="button-secondary" onClick={downloadCsv}>
            Download CSV
          </button>
        </p>
      </section>
    </>
  );
}
