"use client";

import { useState, useTransition } from "react";

import type { Site } from "@/lib/types";

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-600";
const label = "block text-[11px] font-semibold uppercase tracking-wide text-green-600";

export function SettingsForm({
  site,
  action,
}: {
  site: Site;
  action: (formData: FormData) => Promise<void>;
}) {
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      try {
        await action(data);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not save");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <fieldset className="rounded-xl border border-line bg-white p-5">
        <legend className="px-2 font-display text-base uppercase text-forest">Contact</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={label}>Phone (as displayed)</label>
            <input id="phone" name="phone" defaultValue={site.phone} className={field} />
          </div>
          <div>
            <label htmlFor="phoneE164" className={label}>Phone (dialable)</label>
            <input id="phoneE164" name="phoneE164" defaultValue={site.phoneE164} className={field} />
          </div>
          <div>
            <label htmlFor="whatsapp" className={label}>WhatsApp number (digits only)</label>
            <input id="whatsapp" name="whatsapp" defaultValue={site.whatsapp} className={field} />
          </div>
          <div>
            <label htmlFor="email" className={label}>Email</label>
            <input id="email" name="email" type="email" defaultValue={site.email} className={field} />
          </div>
          <div>
            <label htmlFor="location" className={label}>Location</label>
            <input id="location" name="location" defaultValue={site.location} className={field} />
          </div>
          <div>
            <label htmlFor="hours" className={label}>Opening hours</label>
            <input id="hours" name="hours" defaultValue={site.hours} className={field} />
          </div>
        </div>
      </fieldset>

      <fieldset className="rounded-xl border border-line bg-white p-5">
        <legend className="px-2 font-display text-base uppercase text-forest">Social links</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {(["facebook", "instagram", "tiktok"] as const).map((key) => (
            <div key={key}>
              <label htmlFor={key} className={`${label} capitalize`}>{key}</label>
              <input id={key} name={key} type="url" defaultValue={site.socials[key]} className={field} />
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-xl border border-line bg-white p-5">
        <legend className="px-2 font-display text-base uppercase text-forest">Hero stats</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="grid grid-cols-[100px_1fr] gap-2">
              <div>
                <label htmlFor={`stat_value_${i}`} className={label}>Value</label>
                <input id={`stat_value_${i}`} name={`stat_value_${i}`}
                       defaultValue={site.stats[i]?.value ?? ""} className={field} />
              </div>
              <div>
                <label htmlFor={`stat_label_${i}`} className={label}>Label</label>
                <input id={`stat_label_${i}`} name={`stat_label_${i}`}
                       defaultValue={site.stats[i]?.label ?? ""} className={field} />
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-xl border border-line bg-white p-5">
        <legend className="px-2 font-display text-base uppercase text-forest">About text</legend>
        <div className="space-y-4">
          <div>
            <label htmlFor="about" className={label}>About paragraph</label>
            <textarea id="about" name="about" rows={3} defaultValue={site.about} className={`${field} resize-y`} />
          </div>
          <div>
            <label htmlFor="mission" className={label}>Mission</label>
            <textarea id="mission" name="mission" rows={2} defaultValue={site.mission} className={`${field} resize-y`} />
          </div>
          <div>
            <label htmlFor="vision" className={label}>Vision</label>
            <textarea id="vision" name="vision" rows={2} defaultValue={site.vision} className={`${field} resize-y`} />
          </div>
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded-lg border border-gold bg-gold/15 p-4 text-sm text-forest">{error}</p>
      )}

      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending}
                className="rounded-lg bg-green-700 px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600 disabled:opacity-60">
          {pending ? "Saving…" : "Save settings"}
        </button>
        {saved && <span className="text-sm font-semibold text-green-600">Saved. The site is updated.</span>}
      </div>
    </form>
  );
}
