import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { EventCountdown } from "@/components/EventCountdown";
import { PageHero } from "@/components/PageHero";
import { getPastEvents, getUpcomingEvents } from "@/lib/content";
import { formatDateTime, imageAlt, imageSrc, priceLabel } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming HikeQuest hikes, rides and group trips across Kenya, with dates, distances, start points and fees.",
};

function EventCard({ event, past = false }: { event: EventItem; past?: boolean }) {
  return (
    <article className={`overflow-hidden rounded-xl border bg-white shadow-card ${past ? "border-line opacity-95" : "border-green-600"}`}>
      <div className="relative aspect-[16/9]">
        <Image src={imageSrc(event.image, 800)} alt={imageAlt(event.image, event.title)} fill
               sizes="(max-width: 768px) 100vw, 50vw"
               className={`object-cover ${past ? "grayscale-[35%]" : ""}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/92 via-forest/25 to-transparent" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
          past ? "bg-white/85 text-forest" : "bg-gold text-forest"}`}>
          {past ? "Past event" : "Upcoming"}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-lime">{event.subtitle}</p>
          <h2 className="mt-1 font-display text-xl uppercase text-white">{event.title}</h2>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm font-semibold text-forest">{formatDateTime(event.startsAt)}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-green-600">Start</dt>
            <dd className="text-muted">{event.locationFrom}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-green-600">Finish</dt>
            <dd className="text-muted">{event.locationTo}</dd>
          </div>
          {event.distanceKm > 0 && (
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-green-600">Distance</dt>
              <dd className="text-muted">{event.distanceKm} km</dd>
            </div>
          )}
          {event.feeKsh > 0 && (
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-green-600">{event.feeLabel}</dt>
              <dd className="text-muted">{priceLabel(event.feeKsh)}</dd>
            </div>
          )}
        </dl>

        {!past && (
          <div className="mt-5">
            <EventCountdown startsAt={event.startsAt} />
          </div>
        )}

        <div className="mt-5 flex gap-2">
          <Link href={`/events/${event.slug}`}
                className="flex-1 rounded-lg border border-line px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-forest transition hover:border-green-600 hover:text-green-600">
            Event details
          </Link>
          {!past && (
            <Link href={`/book?event=${event.slug}`}
                  className="flex-1 rounded-lg bg-green-700 px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
              Reserve a place
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <PageHero title="HikeQuest" accent="Events" image="hq-cycling-signpost"
                crumb={[{ href: "/events", label: "Events" }]}
                intro="Group rides, sunrise hikes and one-off challenges. Places are limited on every date, so reserve early." />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <h2 className="font-display text-2xl uppercase text-forest">
            Upcoming <span className="text-lime">events</span>
          </h2>

          {upcoming.length ? (
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {upcoming.map((e) => <EventCard key={e.slug} event={e} />)}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-dashed border-line bg-sand p-12 text-center">
              <p className="font-display text-lg uppercase text-forest">No dates on the calendar yet</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                The next set of dates goes up shortly. Send us a message and we will tell you first.
              </p>
              <Link href="/contact"
                    className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white">
                Get in touch
              </Link>
            </div>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="bg-sand py-14 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-2xl uppercase text-forest">
              Past <span className="text-lime">events</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted">
              Where we have already been. Most of these run again, so ask if you missed one.
            </p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {past.map((e) => <EventCard key={e.slug} event={e} past />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
