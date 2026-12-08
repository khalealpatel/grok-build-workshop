import type { ClubEvent } from "./types";

export type EventInput = {
  name?: string;
  date?: string;
  location?: string;
};

export type CreateEventResult =
  | { ok: true; event: ClubEvent }
  | { ok: false; error: string };

/**
 * Check what the organizer typed and turn it into a ClubEvent.
 * Pure function: it doesn't save anything, which makes it easy to test.
 */
export function buildEvent(
  input: EventInput,
  id: string,
  now: Date = new Date(),
): CreateEventResult {
  const name = (input.name ?? "").trim();
  const date = (input.date ?? "").trim();
  const location = (input.location ?? "").trim();

  if (!name) return { ok: false, error: "Give your event a name." };
  if (name.length > 100) return { ok: false, error: "Keep the name under 100 characters." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: "Pick a date." };
  if (location.length > 100) return { ok: false, error: "Keep the location under 100 characters." };

  return {
    ok: true,
    event: { id, name, date, location, createdAt: now.toISOString() },
  };
}

/** "2026-12-08" -> "Tue, Dec 8, 2026" */
export function formatEventDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) return date;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
