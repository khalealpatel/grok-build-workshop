import { readDb } from "@/lib/db";
import { isDemoMode } from "@/lib/demo-mode";

// GET /api/events/:id/attendees -> who has checked in (names + times, no emails).
// The organizer page calls this every few seconds to stay live.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (isDemoMode()) return Response.json({ error: "Not available in demo mode" }, { status: 404 });
  const { id } = await params;
  const db = readDb();
  if (!db.events.some((e) => e.id === id)) {
    return Response.json({ error: "Event not found" }, { status: 404 });
  }
  const attendees = db.attendees
    .filter((a) => a.eventId === id)
    .map(({ name, checkedInAt }) => ({ name, checkedInAt }));
  return Response.json({ attendees }, { headers: { "Cache-Control": "no-store" } });
}
