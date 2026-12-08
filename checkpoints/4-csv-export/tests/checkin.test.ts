import { describe, expect, it } from "vitest";
import { checkIn, normalizeEmail } from "../lib/checkin";
import type { Attendee } from "../lib/types";

const NOW = new Date("2026-12-08T18:30:00.000Z");

describe("checkIn", () => {
  it("checks in a new attendee", () => {
    const result = checkIn([], "evt1", { name: "Reveille Smith", email: "rev@tamu.edu" }, "a1", NOW);
    expect(result).toEqual({
      status: "checked-in",
      attendee: {
        id: "a1",
        eventId: "evt1",
        name: "Reveille Smith",
        email: "rev@tamu.edu",
        checkedInAt: "2026-12-08T18:30:00.000Z",
      },
    });
  });

  it("cleans up extra spaces in the name and email", () => {
    const result = checkIn([], "evt1", { name: "  Reveille   Smith ", email: " Rev@TAMU.edu  " }, "a1", NOW);
    expect(result.status).toBe("checked-in");
    if (result.status !== "checked-in") return;
    expect(result.attendee.name).toBe("Reveille Smith");
    expect(result.attendee.email).toBe("rev@tamu.edu");
  });

  it("rejects a missing name", () => {
    const result = checkIn([], "evt1", { name: "   ", email: "rev@tamu.edu" }, "a1", NOW);
    expect(result).toEqual({ status: "invalid", error: "Please enter your name." });
  });

  it("rejects an invalid email", () => {
    for (const email of ["", "rev", "rev@tamu", "rev @tamu.edu"]) {
      const result = checkIn([], "evt1", { name: "Rev", email }, "a1", NOW);
      expect(result.status).toBe("invalid");
    }
  });

  it("rejects a name that is too long", () => {
    const result = checkIn([], "evt1", { name: "x".repeat(101), email: "rev@tamu.edu" }, "a1", NOW);
    expect(result.status).toBe("invalid");
  });
});

describe("duplicate check-in", () => {
  const first: Attendee = {
    id: "a1",
    eventId: "evt1",
    name: "Reveille Smith",
    email: "rev@tamu.edu",
    checkedInAt: "2026-12-08T18:00:00.000Z",
  };

  it("does not check in the same email twice for the same event", () => {
    const result = checkIn([first], "evt1", { name: "Reveille Smith", email: "rev@tamu.edu" }, "a2", NOW);
    expect(result).toEqual({ status: "already-checked-in", attendee: first });
  });

  it("treats different capitalization and spaces as the same email", () => {
    const result = checkIn([first], "evt1", { name: "Rev", email: "  REV@tamu.EDU " }, "a2", NOW);
    expect(result.status).toBe("already-checked-in");
  });

  it("keeps the original check-in time and name", () => {
    const result = checkIn([first], "evt1", { name: "Someone Else", email: "rev@tamu.edu" }, "a2", NOW);
    expect(result.status).toBe("already-checked-in");
    if (result.status !== "already-checked-in") return;
    expect(result.attendee.name).toBe("Reveille Smith");
    expect(result.attendee.checkedInAt).toBe("2026-12-08T18:00:00.000Z");
  });

  it("allows the same email at a different event", () => {
    const result = checkIn([first], "evt2", { name: "Reveille Smith", email: "rev@tamu.edu" }, "a2", NOW);
    expect(result.status).toBe("checked-in");
  });

  it("allows a different email at the same event", () => {
    const result = checkIn([first], "evt1", { name: "Sully", email: "sully@tamu.edu" }, "a2", NOW);
    expect(result.status).toBe("checked-in");
  });
});

describe("normalizeEmail", () => {
  it("trims and lowercases", () => {
    expect(normalizeEmail("  Howdy@TAMU.Edu ")).toBe("howdy@tamu.edu");
  });
});
