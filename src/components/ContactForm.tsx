"use client";

import { useState } from "react";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const field =
  "w-full rounded-lg border border-line bg-white px-4 py-3.5 text-sm outline-none transition focus:border-green-600";
const label = "block text-xs font-semibold uppercase tracking-wide text-forest";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "sending" });
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          subject: data.get("subject"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.ok) {
        setState({ kind: "sent" });
        form.reset();
        return;
      }
      setState({ kind: "error", message: json.error ?? "Something went wrong." });
    } catch {
      setState({ kind: "error", message: "We could not reach the server. Please try again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="rounded-xl border-2 border-green-600 bg-white p-8 text-center shadow-card">
        <h2 className="font-display text-xl uppercase text-forest">Message sent</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thanks for getting in touch. We reply to messages the same day during working hours.
        </p>
        <button type="button" onClick={() => setState({ kind: "idle" })}
                className="mt-6 rounded-lg bg-green-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" required autoComplete="name" className={`${field} mt-2`} />
        </div>
        <div>
          <label htmlFor="c-phone" className={label}>Phone</label>
          <input id="c-phone" name="phone" inputMode="tel" autoComplete="tel"
                 className={`${field} mt-2`} placeholder="0712 345 678" />
        </div>
        <div>
          <label htmlFor="c-email" className={label}>Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" className={`${field} mt-2`} />
        </div>
        <div>
          <label htmlFor="subject" className={label}>Subject</label>
          <input id="subject" name="subject" className={`${field} mt-2`}
                 placeholder="Group booking, event, merchandise…" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Message</label>
          <textarea id="message" name="message" rows={6} required maxLength={4000}
                    className={`${field} mt-2 resize-y`} />
        </div>
      </div>

      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="c-website">Leave this field empty</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="mt-4 text-xs text-muted">
        Leave either a phone number or an email address so we can reply.
      </p>

      {state.kind === "error" && (
        <p role="alert" className="mt-5 rounded-lg border border-gold bg-gold/15 p-4 text-sm text-forest">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={state.kind === "sending"}
              className="mt-5 w-full rounded-lg bg-gold px-6 py-4 text-sm font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark disabled:opacity-60">
        {state.kind === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
