"use client";

import { useActionState } from "react";
import { signGuestBook } from "@/lib/actions";

export function SignForm() {
  const [state, action, pending] = useActionState(signGuestBook, {
    status: "idle",
  });
  return (
    <form action={action} className="sign-form">
      <label htmlFor="entry">Your message</label>
      <input
        id="entry"
        name="message"
        type="text"
        required
        minLength={3}
        maxLength={140}
        autoComplete="off"
      />
      <button type="submit" className="button" disabled={pending}>
        {pending ? "Signing…" : "Sign the book"}
      </button>
      <p role="status" data-status={state.status}>
        {state.message}
      </p>
    </form>
  );
}
