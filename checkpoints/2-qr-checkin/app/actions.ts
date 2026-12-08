"use server";

// Server actions: these run on the laptop (the server), not in the browser.
// Forms call them, they save to the database, and they tell the form what happened.

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { buildEvent } from "@/lib/events";
import { checkIn } from "@/lib/checkin";
import { newId, updateDb } from "@/lib/db";

export type CreateEventState = { error?: string };

export async function createEventAction(
  _previous: CreateEventState,
  formData: FormData,
): Promise<CreateEventState> {
  const result = buildEvent(
    {
      name: String(formData.get("name") ?? ""),
      date: String(formData.get("date") ?? ""),
      location: String(formData.get("location") ?? ""),
    },
    newId(),
  );
  if (!result.ok) return { error: result.error };

  updateDb((db) => {
    db.events.push(result.event);
  });
  revalidatePath("/");
  redirect(`/events/${result.event.id}`);
}

export type CheckInState =
  | { status: "idle" }
  | { status: "checked-in" | "already-checked-in"; name: string }
  | { status: "error"; error: string };

export async function checkInAction(
  eventId: string,
  _previous: CheckInState,
  formData: FormData,
): Promise<CheckInState> {
  const result = updateDb((db) => {
    if (!db.events.some((e) => e.id === eventId)) return null;
    const outcome = checkIn(
      db.attendees,
      eventId,
      { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? "") },
      newId(),
    );
    if (outcome.status === "checked-in") db.attendees.push(outcome.attendee);
    return outcome;
  });

  if (!result) return { status: "error", error: "This event doesn't exist anymore." };
  if (result.status === "invalid") return { status: "error", error: result.error };
  return { status: result.status, name: result.attendee.name };
}
