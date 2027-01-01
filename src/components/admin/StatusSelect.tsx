"use client";

import { useTransition } from "react";

export function StatusSelect({
  id,
  value,
  options,
  action,
}: {
  id: string;
  value: string;
  options: string[];
  action: (id: string, status: string) => Promise<void>;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      defaultValue={value}
      disabled={pending}
      aria-label="Status"
      onChange={(e) => {
        const next = e.target.value;
        startTransition(() => { void action(id, next); });
      }}
      className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold uppercase outline-none focus:border-green-600 disabled:opacity-50"
    >
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
