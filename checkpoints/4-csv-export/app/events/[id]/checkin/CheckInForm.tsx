"use client";

import { useActionState } from "react";
import type { CheckInState } from "@/app/actions";

export function CheckInForm({
  action,
}: {
  action: (previous: CheckInState, formData: FormData) => Promise<CheckInState>;
}) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });

  if (state.status === "checked-in") {
    return (
      <div className="message message-success">
        <p style={{ fontSize: "1.3rem", margin: "0 0 4px" }}>You&apos;re checked in, {state.name}! 👍</p>
        <p style={{ margin: 0, fontWeight: 400 }}>Gig &apos;em. You can close this page.</p>
      </div>
    );
  }

  if (state.status === "already-checked-in") {
    return (
      <div className="message message-success">
        <p style={{ fontSize: "1.3rem", margin: "0 0 4px" }}>You&apos;re already checked in, {state.name}.</p>
        <p style={{ margin: 0, fontWeight: 400 }}>No need to do it twice. Enjoy the event!</p>
      </div>
    );
  }

  return (
    <form action={formAction}>
      <label>
        Your name
        <input name="name" required maxLength={100} autoComplete="name" placeholder="Reveille Smith" />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@tamu.edu"
        />
      </label>
      {state.status === "error" && <p className="message message-error">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Checking in…" : "Check in"}
      </button>
    </form>
  );
}
