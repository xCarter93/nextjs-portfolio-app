"use client";

import { useActionState } from "react";
import { signGuestBook } from "@/lib/actions";

export function SignForm() {
  const [state, action, pending] = useActionState(signGuestBook, {
    status: "idle",
  });
  return (
    <form action={action}>
      <label htmlFor="message">Message</label>
      <input
        id="message"
        name="message"
        required
        minLength={3}
        maxLength={140}
      />
      <button type="submit" disabled={pending}>
        {pending ? "Signing…" : "Sign"}
      </button>
      <p role="status">{state.message}</p>
    </form>
  );
}
