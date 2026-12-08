import type { Attendee, ClubEvent } from "./types";

/**
 * Make one CSV cell safe.
 *
 * 1. Spreadsheet apps run cells that start with = + - @ as formulas.
 *    Someone could check in as "=HYPERLINK(...)", so we put a ' in front.
 * 2. Cells with commas, quotes or line breaks get wrapped in "quotes",
 *    and any " inside becomes "".
 */
export function csvCell(value: string): string {
  let text = value;
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  if (/[",\r\n]/.test(text)) text = `"${text.replace(/"/g, '""')}"`;
  return text;
}

/** Attendees -> CSV text that opens cleanly in Excel or Google Sheets. */
export function attendeesToCsv(attendees: Attendee[]): string {
  const header = ["Name", "Email", "Checked in at"];
  const rows = [...attendees]
    .sort((a, b) => a.checkedInAt.localeCompare(b.checkedInAt))
    .map((a) => [a.name, a.email, a.checkedInAt]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

/** "Aggie Robotics: Kickoff!" on 2026-12-08 -> "aggie-robotics-kickoff-2026-12-08-attendees.csv" */
export function csvFilename(event: Pick<ClubEvent, "name" | "date">): string {
  const slug = event.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${slug || "event"}-${event.date}-attendees.csv`;
}
