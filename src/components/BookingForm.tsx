"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { formatPrice, priceLabel, whatsappLink } from "@/lib/format";
import type { Adventure, EventItem } from "@/lib/types";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const field =
  "w-full rounded-lg border border-line bg-white px-4 py-3.5 text-sm outline-none transition focus:border-green-600";
const label = "block text-xs font-semibold uppercase tracking-wide text-forest";

export function BookingForm({
  adventures,
  events,
  whatsapp,
  phone,
  phoneE164,
}: {
  adventures: Adventure[];
  events: EventItem[];
  whatsapp: string;
  phone: string;
  phoneE164: string;
}) {
  const params = useSearchParams();
  const [state, setState] = useState<State>({ kind: "idle" });
  const [choice, setChoice] = useState(() => {
    const event = params.get("event");
    if (event) return `event:${event}`;
    const adventure = params.get("adventure");
    return adventure ? `adventure:${adventure}` : `adventure:${adventures[0]?.slug ?? ""}`;
  });

  const [kind, slug] = choice.split(":");
  const selectedAdventure = kind === "adventure" ? adventures.find((a) => a.slug === slug) : undefined;
  const selectedEvent = kind === "event" ? events.find((e) => e.slug === slug) : undefined;
  // Adventures can carry a band or no price at all; events always have a fee.
  const priceText = selectedAdventure
    ? formatPrice(selectedAdventure.priceKsh, selectedAdventure.priceToKsh,
                  Boolean(selectedAdventure.priceNote))
    : selectedEvent
      ? priceLabel(selectedEvent.feeKsh)
      : "";
  const priceIsFigure = Boolean(
    selectedAdventure ? selectedAdventure.priceKsh : selectedEvent?.feeKsh,
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "sending" });

    const data = new FormData(e.currentTarget);
    const payload = {
      adventureSlug: kind === "adventure" ? slug : null,
      eventSlug: kind === "event" ? slug : null,
      fullName: data.get("fullName"),
      email: data.get("email"),
      phone: data.get("phone"),
      participants: Number(data.get("participants") ?? 1),
      preferredDate: data.get("preferredDate"),
      notes: data.get("notes"),
      website: data.get("website"), // honeypot
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.ok) {
        // No reset here. `e.currentTarget` is null once the handler has
        // awaited, so touching it threw a TypeError that the catch below
        // turned into "we could not reach the server" — on a booking that had
        // already been saved. The form unmounts on success anyway.
        setState({ kind: "sent" });
        return;
      }
      setState({
        kind: "error",
        message: json.error ?? "Something went wrong. Please call us instead.",
      });
    } catch {
      setState({
        kind: "error",
        message: "We could not reach the server. Please check your connection or call us.",
      });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="rounded-xl border-2 border-green-600 bg-white p-8 text-center shadow-card">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-600 text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.6} aria-hidden>
            <path d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <h2 className="mt-5 font-display text-xl uppercase text-forest">Request received</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          We have your details. Someone will call or WhatsApp you to confirm your place and send
          payment details. Places are confirmed once payment is received.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => setState({ kind: "idle" })}
                  className="rounded-lg bg-green-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white">
            Book another
          </button>
          <Link href="/adventures"
                className="rounded-lg border border-line px-5 py-3 text-xs font-bold uppercase tracking-wide text-forest">
            Back to adventures
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="choice" className={label}>What would you like to book?</label>
          <select id="choice" value={choice} onChange={(e) => setChoice(e.target.value)}
                  className={`${field} mt-2`}>
            <optgroup label="Adventures">
              {adventures.map((a) => (
                <option key={a.slug} value={`adventure:${a.slug}`}>
                  {a.title} — {formatPrice(a.priceKsh, a.priceToKsh, Boolean(a.priceNote))}
                </option>
              ))}
            </optgroup>
            {events.length > 0 && (
              <optgroup label="Upcoming events">
                {events.map((ev) => (
                  <option key={ev.slug} value={`event:${ev.slug}`}>
                    {ev.title}{ev.feeKsh > 0 ? ` — ${priceLabel(ev.feeKsh)}` : ""}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </div>

        <div>
          <label htmlFor="fullName" className={label}>Full name</label>
          <input id="fullName" name="fullName" required autoComplete="name"
                 className={`${field} mt-2`} placeholder="Jane Wanjiru" />
        </div>

        <div>
          <label htmlFor="phone" className={label}>Phone number</label>
          <input id="phone" name="phone" required inputMode="tel" autoComplete="tel"
                 className={`${field} mt-2`} placeholder="0712 345 678" />
        </div>

        <div>
          <label htmlFor="email" className={label}>
            Email <span className="font-normal normal-case text-muted">(optional)</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email"
                 className={`${field} mt-2`} placeholder="you@example.com" />
        </div>

        <div>
          <label htmlFor="participants" className={label}>How many people?</label>
          <input id="participants" name="participants" type="number" min={1} max={200}
                 defaultValue={1} className={`${field} mt-2`} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="preferredDate" className={label}>
            Preferred date {selectedEvent && <span className="font-normal normal-case text-muted">(this event has a fixed date)</span>}
          </label>
          <input id="preferredDate" name="preferredDate" type="date"
                 disabled={Boolean(selectedEvent)}
                 className={`${field} mt-2 disabled:bg-sand disabled:text-muted`} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="notes" className={label}>
            Anything we should know? <span className="font-normal normal-case text-muted">(optional)</span>
          </label>
          <textarea id="notes" name="notes" rows={4} maxLength={2000} className={`${field} mt-2 resize-y`}
                    placeholder="Pickup point, fitness level, dietary needs, anything else." />
        </div>
      </div>

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-sand p-4">
        <p className="text-sm text-muted">
          <span className="font-display text-lg text-green-600">{priceText}</span>
          {priceIsFigure ? " per person" : ""}
        </p>
        <p className="text-xs text-muted">Payment details are sent after we confirm your place.</p>
      </div>

      {state.kind === "error" && (
        <p role="alert" className="mt-5 rounded-lg border border-gold bg-gold/15 p-4 text-sm text-forest">
          {state.message}{" "}
          <a href={whatsappLink(whatsapp, "Hi HikeQuest, I would like to book an adventure.")}
             target="_blank" rel="noreferrer noopener" className="font-semibold underline">
            Message us on WhatsApp
          </a>{" "}
          or call <a href={`tel:${phoneE164}`} className="font-semibold underline">{phone}</a>.
        </p>
      )}

      <button type="submit" disabled={state.kind === "sending"}
              className="mt-6 w-full rounded-lg bg-gold px-6 py-4 text-sm font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark disabled:opacity-60">
        {state.kind === "sending" ? "Sending…" : "Request this booking"}
      </button>

      <p className="mt-4 text-center text-xs text-muted">
        Prefer to talk?{" "}
        <a href={whatsappLink(whatsapp, "Hi HikeQuest, I would like to book an adventure.")}
           target="_blank" rel="noreferrer noopener" className="font-semibold text-green-600 underline">
          WhatsApp us
        </a>{" "}
        or call <a href={`tel:${phoneE164}`} className="font-semibold text-green-600 underline">{phone}</a>.
      </p>
    </form>
  );
}
