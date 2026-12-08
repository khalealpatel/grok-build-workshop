import { describe, expect, it } from "vitest";
import { attendeesToCsv, csvCell, csvFilename } from "../lib/csv";
import type { Attendee } from "../lib/types";

function attendee(name: string, email: string, checkedInAt: string): Attendee {
  return { id: email, eventId: "evt1", name, email, checkedInAt };
}

describe("attendeesToCsv", () => {
  it("has just a header row when nobody checked in", () => {
    expect(attendeesToCsv([])).toBe("Name,Email,Checked in at\r\n");
  });

  it("lists attendees in the order they checked in", () => {
    const csv = attendeesToCsv([
      attendee("Second", "b@tamu.edu", "2026-12-08T18:05:00.000Z"),
      attendee("First", "a@tamu.edu", "2026-12-08T18:00:00.000Z"),
    ]);
    expect(csv).toBe(
      "Name,Email,Checked in at\r\n" +
        "First,a@tamu.edu,2026-12-08T18:00:00.000Z\r\n" +
        "Second,b@tamu.edu,2026-12-08T18:05:00.000Z\r\n",
    );
  });

  it("does not change the list it was given", () => {
    const list = [
      attendee("Second", "b@tamu.edu", "2026-12-08T18:05:00.000Z"),
      attendee("First", "a@tamu.edu", "2026-12-08T18:00:00.000Z"),
    ];
    attendeesToCsv(list);
    expect(list[0].name).toBe("Second");
  });

  it("quotes names with commas and quotes so columns don't shift", () => {
    const csv = attendeesToCsv([attendee('Smith, "Rev"', "rev@tamu.edu", "2026-12-08T18:00:00.000Z")]);
    expect(csv.split("\r\n")[1]).toBe('"Smith, ""Rev""",rev@tamu.edu,2026-12-08T18:00:00.000Z');
  });
});

describe("csvCell", () => {
  it("leaves plain text alone", () => {
    expect(csvCell("Reveille")).toBe("Reveille");
  });

  it("quotes line breaks", () => {
    expect(csvCell("line one\nline two")).toBe('"line one\nline two"');
  });

  it("stops spreadsheet formulas from running", () => {
    expect(csvCell("=HYPERLINK(\"http://evil.example\")")).toBe("\"'=HYPERLINK(\"\"http://evil.example\"\")\"");
    expect(csvCell("+1234")).toBe("'+1234");
    expect(csvCell("-1")).toBe("'-1");
    expect(csvCell("@SUM(A1)")).toBe("'@SUM(A1)");
  });
});

describe("csvFilename", () => {
  it("turns the event name and date into a safe file name", () => {
    expect(csvFilename({ name: "Aggie Robotics: Kickoff!", date: "2026-12-08" })).toBe(
      "aggie-robotics-kickoff-2026-12-08-attendees.csv",
    );
  });

  it("falls back to 'event' when the name has no letters or numbers", () => {
    expect(csvFilename({ name: "🎉🎉", date: "2026-12-08" })).toBe("event-2026-12-08-attendees.csv");
  });
});
