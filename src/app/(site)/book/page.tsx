import type { Metadata } from "next";
import { Suspense } from "react";

import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { FormSkeleton } from "@/components/skeletons/blocks";
import { getAdventures, getSite, getUpcomingEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book an Adventure",
  description:
    "Request a place on a HikeQuest hike, camping trip, cycling tour, safari, team building day or road trip.",
};

const STEPS = [
  ["Send the request", "Fill in the form with the trip, the date and how many of you there are."],
  ["We confirm", "We call or WhatsApp you to confirm availability and send M-Pesa details."],
  ["Your place is held", "Once payment lands, your place is confirmed and we send the pickup details."],
];

export default async function BookPage() {
  const [adventures, events, site] = await Promise.all([
    getAdventures(), getUpcomingEvents(), getSite(),
  ]);

  return (
    <>
      <PageHero title="Book An" accent="Adventure" image="adventure-safaris"
                crumb={[{ href: "/book", label: "Book" }]}
                intro="Tell us what you want to do and when. We reply on the same day, usually within a couple of hours." />

      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <Suspense fallback={<FormSkeleton fields={5} textarea />}>
            <BookingForm adventures={adventures} events={events}
                         whatsapp={site.whatsapp} phone={site.phone} phoneE164={site.phoneE164} />
          </Suspense>

          <aside className="space-y-6">
            <div className="rounded-xl border border-line bg-sand p-6">
              <h2 className="font-display text-lg uppercase text-forest">How booking works</h2>
              <ol className="mt-5 space-y-5">
                {STEPS.map(([title, body], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-600 font-display text-sm text-white">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-forest">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <h2 className="font-display text-lg uppercase text-forest">Need to talk first?</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Plenty of people would rather ask a couple of questions before committing. That is fine.
              </p>
              <a href={`tel:${site.phoneE164}`}
                 className="mt-5 block rounded-lg bg-green-700 px-5 py-3.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
                Call {site.phone}
              </a>
              <p className="mt-4 text-xs text-muted">{site.hours}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
