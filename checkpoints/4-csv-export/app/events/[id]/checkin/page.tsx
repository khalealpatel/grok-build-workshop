import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { formatEventDate } from "@/lib/events";
import { checkInAction } from "@/app/actions";
import { CheckInForm } from "./CheckInForm";
import { isDemoMode } from "@/lib/demo-mode";
import { DemoCheckInPage } from "@/app/_demo/DemoCheckInPage";

export const dynamic = "force-dynamic";

// The page people land on after scanning the QR code (on their phone).
export default async function CheckInPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (isDemoMode()) return <DemoCheckInPage id={id} />; // demo: data lives in the browser
  const event = readDb().events.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <section className="card">
      <p className="muted" style={{ margin: 0 }}>Checking in to</p>
      <h1>{event.name}</h1>
      <p className="muted">
        {formatEventDate(event.date)}
        {event.location && ` · ${event.location}`}
      </p>
      <CheckInForm action={checkInAction.bind(null, id)} />
    </section>
  );
}
