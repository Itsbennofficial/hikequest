"use client";

import { useMemo, useState } from "react";

import { AdventureCard } from "@/components/AdventureCard";
import type { Adventure } from "@/lib/types";

const BUDGETS = [
  { id: "all", label: "Any price", test: () => true },
  { id: "under1500", label: "Under Ksh 1,500", test: (a: Adventure) => a.priceKsh < 1500 },
  { id: "1500to2000", label: "Ksh 1,500 to 2,000", test: (a: Adventure) => a.priceKsh >= 1500 && a.priceKsh <= 2000 },
  { id: "over2000", label: "Over Ksh 2,000", test: (a: Adventure) => a.priceKsh > 2000 },
];

export function AdventureFilter({ adventures }: { adventures: Adventure[] }) {
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const test = BUDGETS.find((b) => b.id === budget)?.test ?? (() => true);
    return adventures.filter((a) => {
      if (!test(a)) return false;
      if (!q) return true;
      // Search the destinations too — people look for "Longonot", not "hiking".
      return [a.title, a.summary, a.location, a.difficulty, a.description]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [adventures, budget, query]);

  return (
    <>
      <div className="flex flex-col gap-3 rounded-xl border border-line bg-sand p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="adventure-search" className="sr-only">Search adventures</label>
          <svg viewBox="0 0 24 24" aria-hidden
               className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
               fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input id="adventure-search" type="search" value={query}
                 onChange={(e) => setQuery(e.target.value)}
                 placeholder="Try Longonot, camping or team building"
                 className="w-full rounded-lg border border-line bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-green-600" />
        </div>
        <div>
          <label htmlFor="adventure-budget" className="sr-only">Filter by price</label>
          <select id="adventure-budget" value={budget} onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-lg border border-line bg-white px-4 py-3.5 text-sm outline-none focus:border-green-600 sm:w-56">
            {BUDGETS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
          </select>
        </div>
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        Showing {results.length} of {adventures.length} adventures
      </p>

      {results.length ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => <AdventureCard key={a.slug} adventure={a} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-line bg-sand p-12 text-center">
          <p className="font-display text-lg uppercase text-forest">Nothing matches that</p>
          <p className="mt-2 text-sm text-muted">
            Try a different search, or clear the price filter to see everything.
          </p>
          <button type="button" onClick={() => { setQuery(""); setBudget("all"); }}
                  className="mt-5 rounded-lg bg-green-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
