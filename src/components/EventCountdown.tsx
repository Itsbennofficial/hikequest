"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

const partsFrom = (ms: number): Parts => ({
  days: Math.floor(ms / 86_400_000),
  hours: Math.floor(ms / 3_600_000) % 24,
  minutes: Math.floor(ms / 60_000) % 60,
  seconds: Math.floor(ms / 1000) % 60,
});

export function EventCountdown({ startsAt, compact = false }: { startsAt: string; compact?: boolean }) {
  // Render nothing on the first client paint rather than a server-rendered time
  // that is already wrong: the server and the visitor's clock never match.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const target = new Date(startsAt).getTime();
    const tick = () => setParts(partsFrom(Math.max(0, target - Date.now())));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [startsAt]);

  const cells: [string, number | null][] = [
    ["Days", parts?.days ?? null],
    ["Hours", parts?.hours ?? null],
    ["Minutes", parts?.minutes ?? null],
    ["Seconds", parts?.seconds ?? null],
  ];

  return (
    <div className={`grid grid-cols-4 gap-2 ${compact ? "max-w-[280px]" : ""}`}>
      {cells.map(([label, value]) => (
        <div key={label}
             className="rounded-lg bg-forest px-1 py-2 text-center text-white sm:px-2 sm:py-2.5">
          <span className="block font-display text-lg tabular-nums sm:text-2xl">
            {value === null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-wide text-lime sm:text-[10px]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
