"use client";

import { useState, useTransition } from "react";

import { formatPrice } from "@/lib/format";
import type { Adventure } from "@/lib/types";

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-600";
const label = "block text-[11px] font-semibold uppercase tracking-wide text-green-600";

export function AdventureEditor({
  adventure,
  action,
}: {
  adventure: Adventure;
  action: (slug: string, formData: FormData) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      try {
        await action(adventure.slug, data);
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
          <span className="block font-display text-base uppercase text-forest">{adventure.title}</span>
          <span className="mt-0.5 block text-xs text-muted">
            {formatPrice(adventure.priceKsh, adventure.priceToKsh, Boolean(adventure.priceNote))} · {adventure.duration}
          </span>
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
              <label htmlFor={`title-${adventure.slug}`} className={label}>Title</label>
              <input id={`title-${adventure.slug}`} name="title" defaultValue={adventure.title}
                     required className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`summary-${adventure.slug}`} className={label}>Card summary</label>
              <input id={`summary-${adventure.slug}`} name="summary" defaultValue={adventure.summary}
                     className={field} />
            </div>
            <div>
              <label htmlFor={`price-${adventure.slug}`} className={label}>Price from (Ksh)</label>
              <input id={`price-${adventure.slug}`} name="price_ksh" type="number" min={0}
                     defaultValue={adventure.priceKsh} className={field} />
            </div>
            <div>
              <label htmlFor={`duration-${adventure.slug}`} className={label}>Duration</label>
              <input id={`duration-${adventure.slug}`} name="duration" defaultValue={adventure.duration}
                     className={field} />
            </div>
            <div>
              <label htmlFor={`difficulty-${adventure.slug}`} className={label}>Difficulty</label>
              <input id={`difficulty-${adventure.slug}`} name="difficulty" defaultValue={adventure.difficulty}
                     className={field} />
            </div>
            <div>
              <label htmlFor={`group-${adventure.slug}`} className={label}>Group size</label>
              <input id={`group-${adventure.slug}`} name="group_size" defaultValue={adventure.groupSize}
                     className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`location-${adventure.slug}`} className={label}>Destinations</label>
              <input id={`location-${adventure.slug}`} name="location" defaultValue={adventure.location}
                     className={field} />
            </div>
          </div>

          <label className="mt-4 flex items-center gap-2 text-sm text-forest">
            <input type="checkbox" name="active" defaultChecked className="h-4 w-4 accent-green-600" />
            Show this adventure on the website
          </label>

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
