import type { Attendee } from "./types";

export type CheckInInput = {
  name?: string;
  email?: string;
};

export type CheckInResult =
  | { status: "checked-in"; attendee: Attendee }
  | { status: "already-checked-in"; attendee: Attendee }
  | { status: "invalid"; error: string };

/** "  Reveille@TAMU.edu " -> "reveille@tamu.edu" */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Decide what happens when someone checks in.
 *
 * - Bad input            -> "invalid" with a friendly message
 * - Email already used   -> "already-checked-in" (we keep the first check-in)
 * - Otherwise            -> "checked-in" with the new attendee
 *
 * Pure function: you give it the attendees that already exist and it tells
 * you the result. The caller is the one who saves the new attendee.
 */
export function checkIn(
  existing: Attendee[],
  eventId: string,
  input: CheckInInput,
  id: string,
  now: Date = new Date(),
): CheckInResult {
  const name = (input.name ?? "").trim().replace(/\s+/g, " ");
  const email = normalizeEmail(input.email ?? "");

  if (!name) return { status: "invalid", error: "Please enter your name." };
  if (name.length > 100) return { status: "invalid", error: "That name is too long." };
  if (!EMAIL_PATTERN.test(email)) {
    return { status: "invalid", error: "Please enter a valid email address." };
  }

  const duplicate = existing.find(
    (a) => a.eventId === eventId && normalizeEmail(a.email) === email,
  );
  if (duplicate) return { status: "already-checked-in", attendee: duplicate };

  return {
    status: "checked-in",
    attendee: { id, eventId, name, email, checkedInAt: now.toISOString() },
  };
}
