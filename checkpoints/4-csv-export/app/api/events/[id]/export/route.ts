import { readDb } from "@/lib/db";
import { isDemoMode } from "@/lib/demo-mode";
import { attendeesToCsv, csvFilename } from "@/lib/csv";

// GET /api/events/:id/export -> downloads a .csv of everyone who checked in.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (isDemoMode()) return new Response("Not available in demo mode", { status: 404 });
  const { id } = await params;
  const db = readDb();
  const event = db.events.find((e) => e.id === id);
  if (!event) return new Response("Event not found", { status: 404 });

  const csv = attendeesToCsv(db.attendees.filter((a) => a.eventId === id));
  // "﻿" at the start tells Excel the file is UTF-8, so names like "José" look right.
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${csvFilename(event)}"`,
      "Cache-Control": "no-store",
    },
  });
}
