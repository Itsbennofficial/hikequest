"use client";

import { useState, useTransition } from "react";

import { formatDateTime } from "@/lib/format";
import { useIsPast } from "@/lib/use-is-past";
import type { EventItem } from "@/lib/types";

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-600";
const label = "block text-[11px] font-semibold uppercase tracking-wide text-green-600";

/** datetime-local wants `YYYY-MM-DDTHH:mm` in local time and rejects anything
 *  with a zone offset, so the stored ISO string has to be trimmed for the input. */
const toLocalInput = (iso: string) => {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export function EventEditor({
  event,
  action,
}: {
  event: EventItem;
  action: (slug: string, formData: FormData) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const isPast = useIsPast(event.startsAt, event.status === "past");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      try {
        await action(event.slug, data);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not save");
      }
    });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 p-5 text-left">
        <span>
          <span className="flex items-center gap-2">
            <span className="font-display text-base uppercase text-forest">{event.title}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
              isPast ? "bg-sand text-muted" : "bg-lime text-forest"}`}>
              {isPast ? "Past" : "Upcoming"}
            </span>
          </span>
          <span className="mt-0.5 block text-xs text-muted">{formatDateTime(event.startsAt)}</span>
        </span>
        <span className="flex items-center gap-3">
          {saved && <span className="text-xs font-semibold text-green-600">Saved</span>}
          <svg viewBox="0 0 24 24" className={`h-5 w-5 text-green-600 transition-transform ${open ? "rotate-180" : ""}`}
               fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {open && (
        <form onSubmit={onSubmit} className="border-t border-line bg-sand p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor={`t-${event.slug}`} className={label}>Title</label>
              <input id={`t-${event.slug}`} name="title" defaultValue={event.title} required className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`s-${event.slug}`} className={label}>Subtitle</label>
              <input id={`s-${event.slug}`} name="subtitle" defaultValue={event.subtitle} className={field} />
            </div>
            <div>
              <label htmlFor={`d-${event.slug}`} className={label}>Starts</label>
              <input id={`d-${event.slug}`} name="starts_at" type="datetime-local"
                     defaultValue={toLocalInput(event.startsAt)} className={field} />
            </div>
            <div>
              <label htmlFor={`st-${event.slug}`} className={label}>Status</label>
              <select id={`st-${event.slug}`} name="status" defaultValue={event.status} className={field}>
                <option value="upcoming">Upcoming</option>
                <option value="past">Past</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label htmlFor={`lf-${event.slug}`} className={label}>Start point</label>
              <input id={`lf-${event.slug}`} name="location_from" defaultValue={event.locationFrom} className={field} />
            </div>
            <div>
              <label htmlFor={`lt-${event.slug}`} className={label}>Finish</label>
              <input id={`lt-${event.slug}`} name="location_to" defaultValue={event.locationTo} className={field} />
            </div>
            <div>
              <label htmlFor={`km-${event.slug}`} className={label}>Distance (km)</label>
              <input id={`km-${event.slug}`} name="distance_km" type="number" min={0}
                     defaultValue={event.distanceKm} className={field} />
            </div>
            <div>
              <label htmlFor={`f-${event.slug}`} className={label}>Fee (Ksh)</label>
              <input id={`f-${event.slug}`} name="fee_ksh" type="number" min={0}
                     defaultValue={event.feeKsh} className={field} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm text-forest">
              <input type="checkbox" name="featured" defaultChecked={event.featured}
                     className="h-4 w-4 accent-green-600" />
              Feature on the home page
            </label>
            <label className="flex items-center gap-2 text-sm text-forest">
              <input type="checkbox" name="active" defaultChecked className="h-4 w-4 accent-green-600" />
              Show on the website
            </label>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-lg border border-gold bg-gold/15 p-3 text-sm text-forest">
              {error}
            </p>
          )}

          <button type="submit" disabled={pending}
                  className="mt-5 rounded-lg bg-green-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600 disabled:opacity-60">
            {pending ? "Saving…" : "Save changes"}
          </button>
        </form>
      )}
    </div>
  );
}
