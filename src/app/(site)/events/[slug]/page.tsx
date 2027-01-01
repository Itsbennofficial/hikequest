import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EventCountdown } from "@/components/EventCountdown";
import { PastOrUpcoming } from "@/components/PastOrUpcoming";
import { StructuredData } from "@/components/StructuredData";
import { getEvent, getEvents, getSite } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { formatDateTime, imageAlt, imageSrc, priceLabel, whatsappLink } from "@/lib/format";

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(props: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const event = await getEvent(slug);
  if (!event) return { title: "Event not found" };
  return {
    title: event.title,
    description: event.description.slice(0, 160),
    openGraph: { images: [imageSrc(event.image)] },
  };
}

export default async function EventDetailPage(props: PageProps<"/events/[slug]">) {
  const { slug } = await props.params;
  const [event, all, site] = await Promise.all([getEvent(slug), getEvents(), getSite()]);

  if (!event) notFound();

  const storedPast = event.status === "past";
  const others = all.filter((e) => e.slug !== event.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: event.title,
    description: event.description,
    startDate: event.startsAt,
    eventStatus: `https://schema.org/Event${event.status === "cancelled" ? "Cancelled" : "Scheduled"}`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: new URL(imageSrc(event.image), SITE_URL).toString(),
    location: { "@type": "Place", name: event.locationFrom,
      address: { "@type": "PostalAddress", addressCountry: "KE" } },
    organizer: { "@type": "Organization", name: site.name, url: SITE_URL },
    offers: {
      "@type": "Offer",
      price: event.feeKsh,
      priceCurrency: "KES",
      availability: storedPast ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      url: new URL(`/book?event=${event.slug}`, SITE_URL).toString(),
    },
  };

  return (
    <>
      <StructuredData data={schema} />
      <section className="relative isolate overflow-hidden">
        <Image src={imageSrc(event.image)} alt={imageAlt(event.image, event.title)} fill
               sizes="100vw" className="-z-10 object-cover" preload />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/94 via-forest/80 to-forest/50" />
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-lime">Home</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden>/</span>
                <Link href="/events" className="hover:text-lime">Events</Link></li>
            </ol>
          </nav>
          <PastOrUpcoming
            startsAt={event.startsAt}
            initialPast={storedPast}
            past={<span className="inline-block rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-forest">Past event</span>}
            upcoming={<span className="inline-block rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-forest">Upcoming</span>}
          />
          <h1 className="mt-4 font-display text-[clamp(2rem,7vw,3.5rem)] uppercase text-white">
            {event.title}
          </h1>
          <p className="mt-2 text-[15px] font-semibold text-lime">{event.subtitle}</p>
          <p className="mt-3 text-[15px] text-white/85">{formatDateTime(event.startsAt)}</p>

          <PastOrUpcoming
            startsAt={event.startsAt}
            initialPast={storedPast}
            past={null}
            upcoming={
              <div className="mt-7 max-w-sm">
                <EventCountdown startsAt={event.startsAt} />
              </div>
            }
          />
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <div>
            <h2 className="font-display text-xl uppercase text-forest">About this event</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{event.description}</p>

            {event.includes.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-xl uppercase text-forest">
                  What is included
                </h2>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {event.includes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-green-600"
                           fill="none" stroke="currentColor" strokeWidth={2.6} aria-hidden>
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {event.poster && (
              <>
                <h2 className="mt-10 font-display text-xl uppercase text-forest">Event poster</h2>
                <div className="mt-5 overflow-hidden rounded-xl bg-forest p-3">
                  <Image src={imageSrc(event.poster)} alt={imageAlt(event.poster, `${event.title} poster`)}
                         width={1153} height={1600} sizes="(max-width: 1024px) 100vw, 55vw"
                         className="mx-auto h-auto w-full max-w-lg rounded-lg" />
                </div>
              </>
            )}

            <h2 className="mt-10 font-display text-xl uppercase text-forest">The route</h2>
            <ol className="mt-5 space-y-5 border-l-2 border-line pl-6">
              <li className="relative">
                <span className="absolute -left-[31px] grid h-5 w-5 place-items-center rounded-full bg-green-600 text-[10px] font-bold text-white">1</span>
                <h3 className="font-display text-base uppercase text-green-600">Start</h3>
                <p className="mt-1 text-sm text-muted">{event.locationFrom}</p>
              </li>
              <li className="relative">
                <span className="absolute -left-[31px] grid h-5 w-5 place-items-center rounded-full bg-green-600 text-[10px] font-bold text-white">2</span>
                <h3 className="font-display text-base uppercase text-green-600">Finish</h3>
                <p className="mt-1 text-sm text-muted">{event.locationTo}</p>
              </li>
            </ol>
            <p className="mt-5 text-sm text-muted">
              {event.distanceKm > 0 ? `Total distance ${event.distanceKm} km. ` : ""}
              {event.feeKsh > 0 ? `${event.feeLabel} ${priceLabel(event.feeKsh)}.` : ""}
            </p>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <dl className="space-y-4 text-sm">
                {[
                  ["Date and time", formatDateTime(event.startsAt)],
                  ["Start point", event.locationFrom],
                  ["Finish", event.locationTo],
                  ...(event.distanceKm > 0
                    ? [["Distance", `${event.distanceKm} km`] as const]
                    : []),
                  ...(event.feeKsh > 0
                    ? [[event.feeLabel, priceLabel(event.feeKsh)] as const]
                    : []),
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-green-600">{label}</dt>
                    <dd className="text-right text-muted">{value}</dd>
                  </div>
                ))}
              </dl>

              {event.payNote && (
                <p className="mt-4 rounded-lg bg-sand p-3 text-xs leading-relaxed text-muted">
                  <span className="font-semibold text-forest">How to pay:</span> {event.payNote}
                </p>
              )}

              <PastOrUpcoming
                startsAt={event.startsAt}
                initialPast={storedPast}
                past={
                  <>
                    <p className="mt-6 rounded-lg bg-sand p-4 text-sm text-muted">
                      This event has already run. Most of ours repeat, so tell us to
                      keep you posted and you will hear before the next one fills.
                    </p>
                    {/* The archive would otherwise be a dead end. Every past
                        event repeats — the posters say Fourth Edition, Fifth
                        Edition — so the useful action is not "browse something
                        else", it is "tell me when this one runs again". */}
                    <a href={whatsappLink(site.whatsapp,
                          `Hi HikeQuest, please let me know when the ${event.title} runs again.`)}
                       target="_blank" rel="noreferrer noopener"
                       className="mt-4 block rounded-lg bg-gold px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
                      Tell me when this runs again
                    </a>
                    <Link href="/events"
                          className="mt-3 block rounded-lg border border-line px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest transition hover:border-green-600 hover:text-green-600">
                      See upcoming events
                    </Link>
                  </>
                }
                upcoming={
                  <Link href={`/book?event=${event.slug}`}
                        className="mt-6 block rounded-lg bg-gold px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
                    Reserve a place
                  </Link>
                }
              />

              <a href={whatsappLink(site.whatsapp, `Hi HikeQuest, I would like to ask about the ${event.title}.`)}
                 target="_blank" rel="noreferrer noopener"
                 className="mt-3 block rounded-lg border border-line px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest transition hover:border-green-600 hover:text-green-600">
                Ask on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-sand py-14 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-2xl uppercase text-forest">
              Other <span className="text-lime">events</span>
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {others.map((e) => (
                <li key={e.slug}>
                  <Link href={`/events/${e.slug}`}
                        className="group flex gap-4 rounded-xl border border-line bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg">
                      <Image src={imageSrc(e.image, 800)} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                    <span>
                      <span className="block font-display text-sm uppercase text-forest">{e.title}</span>
                      <span className="mt-1 block text-xs text-muted">{formatDateTime(e.startsAt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
