"use client";

import { useActionState } from "react";
import { site } from "@/content/site";
import { sendMessage } from "@/lib/actions";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
] as const;

export function MessageForm() {
  const [state, action, pending] = useActionState(
    async (...[previous, formData]: Parameters<typeof sendMessage>) => ({
      ...(await sendMessage(previous, formData)),
      submitted: Object.fromEntries(formData) as Record<string, string>,
    }),
    { status: "idle", submitted: {} },
  );
  // React resets the form after an action, so put failed input back.
  const values = state.status === "error" ? state.submitted : {};

  const errorProps = (name: string) =>
    state.fieldErrors?.[name] && {
      "aria-invalid": true,
      "aria-describedby": `${name}-error`,
    };
  const error = (name: string) =>
    state.fieldErrors?.[name] && (
      <p id={`${name}-error`} className="field-error">
        {state.fieldErrors[name][0]}
      </p>
    );

  return (
    <form action={action} className="mail-form" noValidate>
      <p className="mail-to">
        <span>To</span> {site.name}
      </p>
      {fields.map(({ name, label, ...field }) => (
        <div key={name} className="mail-row">
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            required
            defaultValue={values[name]}
            {...field}
            {...errorProps(name)}
          />
          {error(name)}
        </div>
      ))}
      <div className="mail-message">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={1000}
          defaultValue={values.message}
          {...errorProps("message")}
        />
        {error("message")}
      </div>
      <div className="mail-send">
        <button type="submit" className="button" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
        <p role="status" data-status={state.status}>
          {state.message}
        </p>
      </div>
    </form>
  );
}
