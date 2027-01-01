"use client";

import Image from "next/image";
import { useRef } from "react";

import { imageAlt, imageSrc } from "@/lib/format";
import type { GalleryItem } from "@/lib/types";

export function GalleryCarousel({ items }: { items: GalleryItem[] }) {
  const track = useRef<HTMLUListElement>(null);

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 640), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul ref={track}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {items.map((item) => (
          <li key={item.slug}
              className="relative aspect-[4/3] w-[78vw] shrink-0 snap-start overflow-hidden rounded-xl sm:w-[46vw] lg:w-[31%]">
            <Image src={imageSrc(item.slug, 800)} alt={imageAlt(item.slug, item.title)}
                   fill sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 31vw"
                   className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 to-transparent p-4">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="text-[11px] uppercase tracking-wide text-lime">{item.category}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center gap-2 lg:justify-end">
        <button type="button" onClick={() => nudge(-1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-forest transition hover:border-green-600 hover:text-green-600">
          <span className="sr-only">Scroll gallery left</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button type="button" onClick={() => nudge(1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-forest transition hover:border-green-600 hover:text-green-600">
          <span className="sr-only">Scroll gallery right</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
