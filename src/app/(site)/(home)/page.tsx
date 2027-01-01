import Image from "next/image";
import Link from "next/link";

import { AdventureCard } from "@/components/AdventureCard";
import { EventCountdown } from "@/components/EventCountdown";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import {
  getAdventures, getGallery, getHeroSlides, getPosts, getSite,
  getPastEvents, getTestimonials, getUpcomingEvents,
} from "@/lib/content";
import { formatDate, formatDateTime, imageAlt, imageSrc, priceLabel } from "@/lib/format";

const PILLARS = [
  { key: "mission", title: "Our Mission", icon: "target" },
  { key: "vision", title: "Our Vision", icon: "eye" },
  { key: "values", title: "Our Values", icon: "gem" },
] as const;

function PillarIcon({ name }: { name: string }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  if (name === "target")
    return (
      <svg {...common} className="h-full w-full">
        <circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" />
      </svg>
    );
  if (name === "eye")
    return (
      <svg {...common} className="h-full w-full">
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  return (
    <svg {...common} className="h-full w-full">
      <path d="M6 3h12l3 6-9 12L3 9Z" /><path d="M3 9h18M9 3 6 9l6 12M15 3l3 6-6 12" />
    </svg>
  );
}

export default async function HomePage() {
  const [site, slides, adventures, upcoming, past, gallery, posts, testimonials] =
    await Promise.all([
      getSite(), getHeroSlides(), getAdventures(), getUpcomingEvents(),
      getPastEvents(), getGallery(), getPosts(), getTestimonials(),
    ]);

  /* The mockup's "40+ Successful Tours" was a number nobody could stand behind.
     The archive now holds every trip the client has actually run, so the stat is
     counted rather than claimed. It is a smaller number and a true one, and it
     goes up on its own each time an event is added. The other three stats are
     still the client's own claims, flagged in docs/CLIENT-ASSETS.md. */
  const stats = site.stats.map((stat) =>
    /tour/i.test(stat.label)
      ? { value: String(past.length), label: "Trips Run" }
      : stat,
  );

  const featuredEvent = upcoming.find((e) => e.featured) ?? upcoming[0];

  return (
    <>
      <HeroCarousel slides={slides} stats={stats} />

      {/* About + mission / vision / values + the featured event, as laid out in
          the client's mockup. */}
      <section className="bg-sand py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl uppercase text-forest sm:text-3xl">
                About <span className="text-lime">HikeQuest</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{site.about}</p>
              <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-xl">
                <Image src={imageSrc("hq-group-large", 800)} alt={imageAlt("hq-group-large")}
                       fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </div>
              <Link href="/about"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
                Read more
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </div>

            <ul className="space-y-6">
              {PILLARS.map((p) => (
                <li key={p.key} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green-500 p-3 text-white">
                    <PillarIcon name={p.icon} />
                  </span>
                  <div>
                    <h3 className="font-display text-base uppercase text-green-600">{p.title}</h3>
                    {p.key === "values" ? (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {site.values.join(" • ")}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {p.key === "mission" ? site.mission : site.vision}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {featuredEvent ? (
            <aside className="overflow-hidden rounded-xl border-2 border-green-600 bg-white shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                <h2 className="font-display text-sm uppercase tracking-wide text-forest">
                  Upcoming event
                </h2>
                <EventCountdown startsAt={featuredEvent.startsAt} compact />
              </div>
              {/* A poster is artwork, not a backdrop. Show it whole, and put the
                  caption underneath rather than over the bottom of the design —
                  that strip carries the client's phone number and paybill. */}
              {featuredEvent.poster ? (
                <>
                  {/* Intrinsic ratio, not a fixed box: the poster is never
                      cropped and the caption cannot ride over its contact strip. */}
                  <Image src={imageSrc(featuredEvent.poster, 800)}
                         alt={imageAlt(featuredEvent.poster, featuredEvent.title)}
                         width={1153} height={1600} sizes="(max-width: 1024px) 100vw, 33vw"
                         className="h-auto w-full" />
                  <div className="bg-forest px-4 pb-4 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-lime">
                      {featuredEvent.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-xl uppercase text-white">{featuredEvent.title}</h3>
                    <p className="mt-1 text-xs text-white/80">{formatDateTime(featuredEvent.startsAt)}</p>
                  </div>
                </>
              ) : (
                <div className="relative aspect-[4/3]">
                  <Image src={imageSrc(featuredEvent.image, 800)}
                         alt={imageAlt(featuredEvent.image, featuredEvent.title)}
                         fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-lime">
                      {featuredEvent.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-xl uppercase text-white">{featuredEvent.title}</h3>
                    <p className="mt-1 text-xs text-white/80">{formatDateTime(featuredEvent.startsAt)}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between gap-3 p-4">
                <p className="text-sm font-semibold text-green-600">
                  {featuredEvent.feeKsh > 0
                    ? `${featuredEvent.feeLabel} ${priceLabel(featuredEvent.feeKsh)}`
                    : ""}
                </p>
                <Link href={`/events/${featuredEvent.slug}`}
                      className="rounded-lg bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
                  Event details
                </Link>
              </div>
            </aside>
          ) : null}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading title="Our" accent="Adventures"
                          intro="Eight ways to see Kenya. Every trip includes transport from Narok, entry fees and a guide who has walked the route many times before." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {adventures.map((a) => <AdventureCard key={a.slug} adventure={a} />)}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title="Adventure" accent="Gallery" align="left" />
            <Link href="/gallery"
                  className="rounded-lg bg-green-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
              View all photos
            </Link>
          </div>
          <div className="mt-8">
            <GalleryCarousel items={gallery} />
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-16 lg:py-20">
          <div className="container-page">
            <SectionHeading title="What Adventurers" accent="Say" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-card">
                  <div className="flex items-center gap-1 text-gold" aria-label={`${t.rating} out of 5`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                        <path d="m12 2 3 6.5 7 .9-5 4.9 1.2 7L12 18l-6.2 3.3L7 14.3 2 9.4l7-.9Z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
                    <span>
                      <span className="block text-sm font-semibold text-forest">{t.name}</span>
                      <span className="block text-xs text-muted">{t.location}</span>
                    </span>
                    {/* Seeded rows are illustrative. Badge them so a client demo
                        can never read as a real customer review. */}
                    {t.isSample && (
                      <span className="rounded-full bg-sand px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
                        Sample
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="bg-sand py-16 lg:py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title="From The" accent="Trail Journal" align="left" />
              <Link href="/blog" className="text-sm font-semibold text-green-600 link-underline">
                All posts
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {posts.slice(0, 3).map((p) => (
                <article key={p.slug} className="group overflow-hidden rounded-xl border border-line bg-white shadow-card">
                  <Link href={`/blog/${p.slug}`}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={imageSrc(p.image, 800)} alt={imageAlt(p.image, p.title)} fill
                             sizes="(max-width: 768px) 100vw, 33vw"
                             className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">
                        {p.category} · {formatDate(p.publishedAt)}
                      </p>
                      <h3 className="mt-2 font-display text-base uppercase leading-snug text-forest">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative isolate overflow-hidden py-16 lg:py-20">
        <Image src={imageSrc("gallery-chyulu-sunset")} alt="" fill sizes="100vw"
               className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-forest/88" />
        <div className="container-page text-center">
          <h2 className="font-display text-2xl uppercase text-white sm:text-4xl">
            Ready for your next <span className="text-lime">adventure?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/80">
            Tell us the group size and the dates that work. We will come back with a plan, a price per head and a pickup point.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/book"
                  className="rounded-lg bg-gold px-7 py-4 text-sm font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
              Book an adventure
            </Link>
            <a href={`tel:${site.phoneE164}`}
               className="rounded-lg border-2 border-white/70 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:border-lime hover:text-lime">
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
