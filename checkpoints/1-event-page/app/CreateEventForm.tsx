"use client";

import { useActionState } from "react";
import { createEventAction, type CreateEventState } from "./actions";

export function CreateEventForm() {
  const [state, formAction, pending] = useActionState<CreateEventState, FormData>(
    createEventAction,
    {},
  );

  return (
    <form action={formAction}>
      <label>
        Event name
        <input name="name" required maxLength={100} placeholder="Aggie Robotics Kickoff" />
      </label>
      <label>
        Date
        <input name="date" type="date" required />
      </label>
      <label>
        <span>
          Location <span className="muted">(optional)</span>
        </span>
        <input name="location" maxLength={100} placeholder="Zachry 102" />
      </label>
      {state.error && <p className="message message-error">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create event"}
      </button>
    </form>
  );
}
