import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readDb, updateDb } from "../lib/db";
import { checkIn } from "../lib/checkin";

// These tests use a throwaway folder so they never touch your real .data/db.json.
let dir: string;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "aggie-checkin-test-"));
  process.env.DATA_DIR = dir;
});

afterEach(() => {
  delete process.env.DATA_DIR;
  fs.rmSync(dir, { recursive: true, force: true });
});

describe("db", () => {
  it("starts empty", () => {
    expect(readDb()).toEqual({ events: [], attendees: [] });
  });

  it("saves check-ins to disk and still catches duplicates after reloading", () => {
    const save = (email: string, id: string) =>
      updateDb((db) => {
        const result = checkIn(db.attendees, "evt1", { name: "Rev", email }, id);
        if (result.status === "checked-in") db.attendees.push(result.attendee);
        return result.status;
      });

    expect(save("rev@tamu.edu", "a1")).toBe("checked-in");
    expect(save("REV@tamu.edu", "a2")).toBe("already-checked-in");
    expect(save("sully@tamu.edu", "a3")).toBe("checked-in");

    const saved = JSON.parse(fs.readFileSync(path.join(dir, "db.json"), "utf8"));
    expect(saved.attendees.map((a: { id: string }) => a.id)).toEqual(["a1", "a3"]);
  });
});
