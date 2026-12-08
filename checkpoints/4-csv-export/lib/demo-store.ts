// The demo-mode version of lib/db.ts. Instead of a JSON file on the server,
// everything lives in the visitor's browser (localStorage), so nobody can post
// anything that other visitors would see.
//
// These functions take the storage as an argument instead of using
// window.localStorage directly. That keeps them testable without a browser.

import { buildEvent, type CreateEventResult, type EventInput } from "./events";
import { checkIn, type CheckInInput, type CheckInResult } from "./checkin";
import type { Attendee, ClubEvent, Database } from "./types";

export const DEMO_STORAGE_KEY = "aggie-checkin-demo-v1";
export const DEMO_EVENT_ID = "demo";
export const DEMO_EVENT_NAME = "Demo: Grok Build Night";

/** The parts of window.localStorage we use. */
export type DemoStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** A short random id like "k3f9a2c1". Works in browsers and in Node. */
export function demoId(): string {
  const bytes = new Uint8Array(4);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** "2026-12-08" for the given moment, in the visitor's own time zone. */
function localDate(now: Date): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const SAMPLE_PEOPLE = [
  { name: "Alex Demo", email: "alex.demo@example.com", minutesAgo: 14 },
  { name: "Jordan Sample", email: "jordan.sample@example.com", minutesAgo: 9 },
  { name: "Sam Placeholder", email: "sam.placeholder@example.com", minutesAgo: 6 },
  { name: "Taylor Example", email: "taylor.example@example.com", minutesAgo: 2 },
];

/** One sample event with a few made-up attendees, so the demo isn't empty. */
export function demoSeed(now: Date = new Date()): Database {
  const event: ClubEvent = {
    id: DEMO_EVENT_ID,
    name: DEMO_EVENT_NAME,
    date: localDate(now),
    location: "Texas A&M",
    createdAt: new Date(now.getTime() - 30 * 60_000).toISOString(),
  };
  const attendees: Attendee[] = SAMPLE_PEOPLE.map((p, i) => ({
    id: `demo-${i + 1}`,
    eventId: DEMO_EVENT_ID,
    name: p.name,
    email: p.email,
    checkedInAt: new Date(now.getTime() - p.minutesAgo * 60_000).toISOString(),
  }));
  return { events: [event], attendees };
}

/** Turn saved text back into a Database, or null if it's missing or broken. */
export function parseDemoDb(raw: string | null | undefined): Database | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<Database>;
    if (!Array.isArray(data.events) || !Array.isArray(data.attendees)) return null;
    return { events: data.events, attendees: data.attendees };
  } catch {
    return null;
  }
}

export function saveDemoDb(storage: DemoStorage, db: Database): void {
  storage.setItem(DEMO_STORAGE_KEY, JSON.stringify(db));
}

/** Read the demo data. The first visit (or broken data) gets the sample event. */
export function loadDemoDb(storage: DemoStorage, now: Date = new Date()): Database {
  const saved = parseDemoDb(storage.getItem(DEMO_STORAGE_KEY));
  if (saved) return saved;
  const seeded = demoSeed(now);
  saveDemoDb(storage, seeded);
  return seeded;
}

/** Start over with just the sample event. */
export function resetDemoDb(storage: DemoStorage, now: Date = new Date()): Database {
  const seeded = demoSeed(now);
  saveDemoDb(storage, seeded);
  return seeded;
}

/** Same rules as the real app (lib/events.ts), saved to the browser instead. */
export function createDemoEvent(
  storage: DemoStorage,
  input: EventInput,
  id: string = demoId(),
  now: Date = new Date(),
): CreateEventResult {
  const result = buildEvent(input, id, now);
  if (!result.ok) return result;
  const db = loadDemoDb(storage, now);
  db.events.push(result.event);
  saveDemoDb(storage, db);
  return result;
}

/** Same rules as the real app (lib/checkin.ts), saved to the browser instead. */
export function demoCheckIn(
  storage: DemoStorage,
  eventId: string,
  input: CheckInInput,
  id: string = demoId(),
  now: Date = new Date(),
): CheckInResult | { status: "not-found" } {
  const db = loadDemoDb(storage, now);
  if (!db.events.some((e) => e.id === eventId)) return { status: "not-found" };
  const result = checkIn(db.attendees, eventId, input, id, now);
  if (result.status === "checked-in") {
    db.attendees.push(result.attendee);
    saveDemoDb(storage, db);
  }
  return result;
}
