"use server";

// Server actions: these run on the laptop (the server), not in the browser.
// Forms call them, they save to the database, and they tell the form what happened.

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { buildEvent } from "@/lib/events";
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
