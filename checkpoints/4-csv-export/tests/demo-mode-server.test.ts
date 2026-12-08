import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { updateDb } from "../lib/db";
import { DEMO_SERVER_WRITE_ERROR } from "../lib/demo-mode";
import { checkInAction, createEventAction } from "../app/actions";
import { GET as getAttendees } from "../app/api/events/[id]/attendees/route";
import { GET as exportCsv } from "../app/api/events/[id]/export/route";

// In demo mode the server must refuse every write, even if someone calls the
// server actions or API routes directly instead of using the page.
let dir: string;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "aggie-demo-server-test-"));
  process.env.DATA_DIR = dir;
  vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "1");
});

afterEach(() => {
  vi.unstubAllEnvs();
  delete process.env.DATA_DIR;
  fs.rmSync(dir, { recursive: true, force: true });
});

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

const params = (id: string) => ({ params: Promise.resolve({ id }) });

describe("demo mode on the server", () => {
  it("updateDb refuses to save and writes no file", () => {
    expect(() => updateDb((db) => db.events.push())).toThrow(DEMO_SERVER_WRITE_ERROR);
    expect(fs.readdirSync(dir)).toEqual([]);
  });

  it("the create-event action refuses and writes no file", async () => {
    const result = await createEventAction({}, form({ name: "Howdy Week", date: "2026-12-10" }));
    expect(result).toEqual({ error: DEMO_SERVER_WRITE_ERROR });
    expect(fs.readdirSync(dir)).toEqual([]);
  });

  it("the check-in action refuses and writes no file", async () => {
    const result = await checkInAction("evt1", { status: "idle" }, form({ name: "Rev", email: "rev@tamu.edu" }));
    expect(result).toEqual({ status: "error", error: DEMO_SERVER_WRITE_ERROR });
    expect(fs.readdirSync(dir)).toEqual([]);
  });

  it("the attendee and CSV routes are switched off", async () => {
    expect((await getAttendees(new Request("http://x"), params("evt1"))).status).toBe(404);
    expect((await exportCsv(new Request("http://x"), params("evt1"))).status).toBe(404);
  });

  it("normal mode still saves (demo mode off)", () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "");
    updateDb((db) => db.events.length);
    expect(fs.readdirSync(dir)).toEqual(["db.json"]);
  });
});
