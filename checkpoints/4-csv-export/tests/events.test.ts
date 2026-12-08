import { describe, expect, it } from "vitest";
import { buildEvent, formatEventDate } from "../lib/events";

const NOW = new Date("2026-12-08T18:30:00.000Z");

describe("buildEvent", () => {
  it("creates an event from the form fields", () => {
    expect(buildEvent({ name: " Howdy Week ", date: "2026-12-08", location: " MSC " }, "e1", NOW)).toEqual({
      ok: true,
      event: { id: "e1", name: "Howdy Week", date: "2026-12-08", location: "MSC", createdAt: NOW.toISOString() },
    });
  });

  it("requires a name and a date", () => {
    expect(buildEvent({ name: "", date: "2026-12-08" }, "e1", NOW).ok).toBe(false);
    expect(buildEvent({ name: "Howdy Week", date: "" }, "e1", NOW).ok).toBe(false);
  });
});

describe("formatEventDate", () => {
  it("formats a date the same way in every time zone", () => {
    expect(formatEventDate("2026-12-08")).toBe("Tue, Dec 8, 2026");
  });
});
