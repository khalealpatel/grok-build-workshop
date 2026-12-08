import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  DEMO_EVENT_ID,
  DEMO_EVENT_NAME,
  DEMO_STORAGE_KEY,
  createDemoEvent,
  demoCheckIn,
  demoId,
  loadDemoDb,
  parseDemoDb,
  resetDemoDb,
  type DemoStorage,
} from "../lib/demo-store";

/** A pretend localStorage that lives in memory. */
function memoryStorage(): DemoStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, String(value)),
    removeItem: (key) => void data.delete(key),
  };
}

const NOW = new Date("2026-12-08T18:30:00.000Z");

describe("demo store: sample data", () => {
  it("seeds the sample event with made-up attendees on the first visit and saves it", () => {
    const storage = memoryStorage();
    const db = loadDemoDb(storage, NOW);

    expect(db.events).toHaveLength(1);
    expect(db.events[0]).toMatchObject({ id: DEMO_EVENT_ID, name: DEMO_EVENT_NAME });
    expect(db.attendees.length).toBeGreaterThanOrEqual(3);
    expect(db.attendees.every((a) => a.eventId === DEMO_EVENT_ID)).toBe(true);
    // Made-up people only: example.com is reserved and never a real inbox.
    expect(db.attendees.every((a) => a.email.endsWith("@example.com"))).toBe(true);
    expect(parseDemoDb(storage.getItem(DEMO_STORAGE_KEY))).toEqual(db);
  });

  it("keeps the visitor's changes instead of re-seeding on the next visit", () => {
    const storage = memoryStorage();
    loadDemoDb(storage, NOW);
    createDemoEvent(storage, { name: "Howdy Week", date: "2026-12-10" }, "e1", NOW);

    const again = loadDemoDb(storage, NOW);
    expect(again.events.map((e) => e.id)).toEqual([DEMO_EVENT_ID, "e1"]);
  });

  it("starts over with the sample event if the saved data is broken", () => {
    const storage = memoryStorage();
    storage.setItem(DEMO_STORAGE_KEY, "{not json");
    expect(loadDemoDb(storage, NOW).events[0].name).toBe(DEMO_EVENT_NAME);

    storage.setItem(DEMO_STORAGE_KEY, JSON.stringify({ events: "nope" }));
    expect(loadDemoDb(storage, NOW).events[0].name).toBe(DEMO_EVENT_NAME);
  });

  it("reset puts back just the sample event", () => {
    const storage = memoryStorage();
    createDemoEvent(storage, { name: "Howdy Week", date: "2026-12-10" }, "e1", NOW);
    const db = resetDemoDb(storage, NOW);
    expect(db.events.map((e) => e.id)).toEqual([DEMO_EVENT_ID]);
    expect(loadDemoDb(storage, NOW)).toEqual(db);
  });
});

describe("demo store: creating events", () => {
  it("saves a valid event to the browser storage", () => {
    const storage = memoryStorage();
    const result = createDemoEvent(storage, { name: " Howdy Week ", date: "2026-12-10", location: "MSC" }, "e1", NOW);
    expect(result).toMatchObject({ ok: true, event: { id: "e1", name: "Howdy Week", location: "MSC" } });
    expect(loadDemoDb(storage, NOW).events.find((e) => e.id === "e1")?.name).toBe("Howdy Week");
  });

  it("uses the same validation as the real app and saves nothing on bad input", () => {
    const storage = memoryStorage();
    const before = JSON.stringify(loadDemoDb(storage, NOW));
    expect(createDemoEvent(storage, { name: "", date: "2026-12-10" }, "e1", NOW)).toEqual({
      ok: false,
      error: "Give your event a name.",
    });
    expect(storage.getItem(DEMO_STORAGE_KEY)).toBe(before);
  });
});

describe("demo store: check-in", () => {
  it("checks someone in to the sample event", () => {
    const storage = memoryStorage();
    const result = demoCheckIn(storage, DEMO_EVENT_ID, { name: "Reveille", email: "rev@tamu.edu" }, "a1", NOW);
    expect(result).toMatchObject({ status: "checked-in", attendee: { id: "a1", email: "rev@tamu.edu" } });
    expect(loadDemoDb(storage, NOW).attendees.some((a) => a.id === "a1")).toBe(true);
  });

  it("catches a duplicate check-in and doesn't save it twice", () => {
    const storage = memoryStorage();
    demoCheckIn(storage, DEMO_EVENT_ID, { name: "Reveille", email: "rev@tamu.edu" }, "a1", NOW);
    const count = loadDemoDb(storage, NOW).attendees.length;

    const again = demoCheckIn(storage, DEMO_EVENT_ID, { name: "Rev", email: " REV@tamu.edu " }, "a2", NOW);
    expect(again.status).toBe("already-checked-in");
    expect(loadDemoDb(storage, NOW).attendees).toHaveLength(count);
  });

  it("treats a sample attendee's email as already checked in", () => {
    const storage = memoryStorage();
    const result = demoCheckIn(storage, DEMO_EVENT_ID, { name: "Alex", email: "alex.demo@example.com" }, "a1", NOW);
    expect(result.status).toBe("already-checked-in");
  });

  it("says not-found for an event that isn't in this browser", () => {
    const storage = memoryStorage();
    expect(demoCheckIn(storage, "someone-elses-event", { name: "Rev", email: "rev@tamu.edu" }, "a1", NOW)).toEqual({
      status: "not-found",
    });
  });

  it("returns friendly errors for bad input without saving", () => {
    const storage = memoryStorage();
    const before = JSON.stringify(loadDemoDb(storage, NOW));
    const result = demoCheckIn(storage, DEMO_EVENT_ID, { name: "Rev", email: "not-an-email" }, "a1", NOW);
    expect(result.status).toBe("invalid");
    expect(storage.getItem(DEMO_STORAGE_KEY)).toBe(before);
  });
});

describe("demo store: stays in the browser", () => {
  let dir: string;
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "aggie-demo-test-"));
    process.env.DATA_DIR = dir;
  });
  afterEach(() => {
    delete process.env.DATA_DIR;
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it("never touches the server's data folder", () => {
    const storage = memoryStorage();
    createDemoEvent(storage, { name: "Howdy Week", date: "2026-12-10" }, "e1", NOW);
    demoCheckIn(storage, "e1", { name: "Rev", email: "rev@tamu.edu" }, "a1", NOW);
    resetDemoDb(storage, NOW);
    expect(fs.readdirSync(dir)).toEqual([]);
  });

  it("makes short random ids", () => {
    const ids = new Set(Array.from({ length: 50 }, demoId));
    expect(ids.size).toBe(50);
    for (const id of ids) expect(id).toMatch(/^[0-9a-f]{8}$/);
  });
});
