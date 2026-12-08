import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { readDb } from "@/lib/db";
import { formatEventDate } from "@/lib/events";
import { checkInUrl } from "@/lib/checkin-url";
import { AttendeeList } from "./AttendeeList";
import { isDemoMode } from "@/lib/demo-mode";
import { DemoEventPage } from "@/app/_demo/DemoEventPage";

export const dynamic = "force-dynamic";

// The organizer's page: QR code to put on screen + live list of who checked in.
export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (isDemoMode()) return <DemoEventPage id={id} />; // demo: data lives in the browser
  const db = readDb();
  const event = db.events.find((e) => e.id === id);
  if (!event) notFound();

  const h = await headers();
  const url = checkInUrl(id, h.get("x-forwarded-host") ?? h.get("host"), h.get("x-forwarded-proto"));
  const qrSvg = await QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#500000" } });

  const attendees = db.attendees
    .filter((a) => a.eventId === id)
    .map(({ name, checkedInAt }) => ({ name, checkedInAt }));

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
          style={{ width: "min(320px, 100%)", margin: "0 auto" }}
          role="img"
          aria-label={`QR code linking to ${url}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
        <p style={{ wordBreak: "break-all" }}>
          <a href={url}>{url}</a>
        </p>
        <p className="muted" style={{ fontSize: "0.9rem" }}>
          Phones must be on the same Wi-Fi as this laptop. Won&apos;t load? Open the link in
          another browser tab to test, or deploy to Vercel.
        </p>
      </section>

      <section className="card">
        <AttendeeList eventId={id} initialAttendees={attendees} />
        <p style={{ marginTop: 16 }}>
          <a className="button button-secondary" href={`/api/events/${id}/export`} download>
            Download CSV
          </a>
        </p>
      </section>
    </>
  );
}
