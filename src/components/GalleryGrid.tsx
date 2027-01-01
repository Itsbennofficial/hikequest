"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { imageAlt, imageSrc } from "@/lib/format";
import type { GalleryItem } from "@/lib/types";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  const move = useCallback(
    (delta: number) =>
      setOpen((current) =>
        current === null ? null : (current + delta + shown.length) % shown.length,
      ),
    [shown.length],
  );

  // Trap focus in the lightbox and wire up keyboard controls, so the dialog is
  // usable without a mouse and Escape always gets you out.
  useEffect(() => {
    if (open === null) return;
    lastFocused.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "Tab") {
        // Only the close button and the two arrows are focusable in here.
        const focusables = document.querySelectorAll<HTMLElement>("[data-lightbox-focus]");
        if (!focusables.length) return;
        const list = Array.from(focusables);
        const idx = list.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        list[(idx + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocused.current?.focus();
    };
  }, [open, move]);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={`rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition ${
                    filter === c
                      ? "bg-green-700 text-white"
                      : "border border-line bg-white text-forest hover:border-green-600 hover:text-green-600"
                  }`}>
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => (
          <li key={item.slug}>
            <button type="button" onClick={() => setOpen(i)}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image src={imageSrc(item.slug, 800)} alt={imageAlt(item.slug, item.title)} fill
                     sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                     className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/92 to-transparent p-4 text-left">
                <span className="block text-sm font-semibold text-white">{item.title}</span>
                <span className="block text-[11px] uppercase tracking-wide text-lime">{item.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && shown[open] && (
        <div role="dialog" aria-modal="true" aria-label={shown[open].title}
             className="fixed inset-0 z-[60] flex items-center justify-center bg-forest/95 p-4"
             onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
          <button ref={closeRef} type="button" data-lightbox-focus onClick={() => setOpen(null)}
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25">
            <span className="sr-only">Close</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <button type="button" data-lightbox-focus onClick={() => move(-1)}
                  className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25">
            <span className="sr-only">Previous photo</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Height-constrained rather than a fixed 3:2 box: most of the
              client's photographs are portrait, and a landscape frame would
              letterbox them down to a strip. */}
          <figure className="flex max-h-full w-full max-w-4xl flex-col items-center">
            <div className="relative h-[65vh] w-full sm:h-[72vh]">
              <Image src={imageSrc(shown[open].slug)} alt={imageAlt(shown[open].slug, shown[open].title)}
                     fill sizes="100vw" className="rounded-xl object-contain" />
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-display text-lg uppercase text-white">{shown[open].title}</p>
              <p className="text-xs uppercase tracking-wide text-lime">
                {shown[open].category} · {open + 1} of {shown.length}
              </p>
            </figcaption>
          </figure>

          <button type="button" data-lightbox-focus onClick={() => move(1)}
                  className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25">
            <span className="sr-only">Next photo</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
