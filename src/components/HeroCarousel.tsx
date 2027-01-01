"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { imageAlt, imageSrc } from "@/lib/format";
import type { HeroSlide, Stat } from "@/lib/types";

const INTERVAL = 7000;

export function HeroCarousel({ slides, stats }: { slides: HeroSlide[]; stats: Stat[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    // Respect a user who has asked the OS for less motion: no auto-advance.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  return (
    <section
      className="relative isolate"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured adventures"
    >
      <div
        className="relative h-[86svh] min-h-[540px] w-full overflow-hidden sm:h-[78svh] lg:h-[88svh]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={imageSrc(slide.image)}
              alt={imageAlt(slide.image, slide.title)}
              fill
              sizes="100vw"
              quality={82}
              className="object-cover"
              // Next 16 replaces `priority` with `preload`.
              preload={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest/88 via-forest/55 to-forest/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-forest/25" />
          </div>
        ))}

        <div className="container-page relative flex h-full flex-col justify-center pb-40 pt-8 sm:pb-44">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lime sm:text-sm">
              {slides[index].eyebrow}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,10vw,5.5rem)] uppercase text-white">
              {slides[index].title}
              <span className="block text-lime">{slides[index].highlight}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-lg">
              {slides[index].body}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/book"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-400 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
                Book an adventure
              </Link>
              <Link href="/gallery"
                    className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-white/70 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:border-lime hover:text-lime">
                <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-current">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                See our journey
              </Link>
            </div>
          </div>
        </div>

        {slides.length > 1 && (
          <>
            <button type="button" onClick={() => go(index - 1)}
                    className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white backdrop-blur transition hover:bg-black/50 md:grid">
              <span className="sr-only">Previous slide</span>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button type="button" onClick={() => go(index + 1)}
                    className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white backdrop-blur transition hover:bg-black/50 md:grid">
              <span className="sr-only">Next slide</span>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>

            <div className="absolute bottom-[124px] left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-[136px] md:hidden">
              {slides.map((s, i) => (
                <button key={s.image} type="button" onClick={() => go(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          i === index ? "w-7 bg-lime" : "w-2 bg-white/50"
                        }`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Stats bar overlaps the base of the hero, as in the mockup. */}
      <div className="container-page relative -mt-28 pb-2 sm:-mt-24">
        <dl className="grid grid-cols-2 overflow-hidden rounded-xl bg-forest/95 shadow-lift backdrop-blur lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label}
                 className={`flex items-center gap-3 px-4 py-5 sm:px-6 ${
                   i % 2 === 1 ? "border-l border-white/10" : ""
                 } ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${
                   i === 2 ? "lg:border-l" : ""
                 } ${i === 3 ? "lg:border-l" : ""}`}>
              <div>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-2xl text-lime sm:text-3xl">{stat.value}</span>
                  <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wide text-white/70 sm:text-xs">
                    {stat.label}
                  </span>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
