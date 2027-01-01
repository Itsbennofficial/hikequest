import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { getFaqs, getSite } from "@/lib/content";
import { imageAlt, imageSrc } from "@/lib/format";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "HikeQuest Tours and Safaris is a youth-driven Kenyan adventure company running guided hikes, camping trips and safaris across the country.",
};

const WHY = [
  { title: "Guides who know the route", body: "Every trip has a lead guide at the front and a sweeper at the back. Nobody walks alone and nobody gets left behind." },
  { title: "One price, no surprises", body: "The figure you see covers transport, entry fees and the guide. Anything extra is listed before you pay rather than collected at the gate." },
  { title: "Groups that stay small", body: "We cap numbers so a hike stays a hike instead of a queue. It is also how people end up leaving with new friends." },
  { title: "Safety taken seriously", body: "First aid kits on every trip, a trained responder in every group and a turn-back call we are willing to make." },
];

export default async function AboutPage() {
  const [site, faqs] = await Promise.all([getSite(), getFaqs()]);

  return (
    <>
      <PageHero title="About" accent="HikeQuest" image="hero-mount-kenya"
                crumb={[{ href: "/about", label: "About us" }]}
                intro={site.about} />

      <section className="py-16 lg:py-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src={imageSrc("hq-group-large")} alt={imageAlt("hq-group-large")} fill
                   sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading title="Our" accent="Story" align="left" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                HikeQuest started the way most Kenyan hiking groups start. A handful of
                friends, one matatu hired for a Saturday and a plan to walk the Ngong
                Hills ridge from end to end.
              </p>
              <p>
                What kept it going was the people who came back. Word spread through
                campuses and workplaces, the group outgrew one vehicle then outgrew a
                second, and the trips widened from day hikes into camping weekends,
                cycling at Hell&apos;s Gate, game drives and road trips to the coast.
              </p>
              <p>
                We are still a youth-driven outfit and we intend to stay one. The point
                has never been to sell a package holiday. It is to get people outdoors
                somewhere in this country they have not seen yet, at a price a young
                Kenyan can actually pay.
              </p>
            </div>
            <Link href="/adventures"
                  className="mt-7 inline-flex rounded-lg bg-green-700 px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
              See our adventures
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-forest py-16 text-white lg:py-20">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {[
            ["Our Mission", site.mission],
            ["Our Vision", site.vision],
            ["Our Values", site.values.join(" • ")],
          ].map(([title, body]) => (
            <div key={title} className="rounded-xl border border-white/15 bg-white/5 p-7">
              <h2 className="font-display text-lg uppercase text-lime">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading title="Why Adventure" accent="With Us" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <div key={w.title} className="flex gap-4 rounded-xl border border-line bg-white p-6 shadow-card">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime font-display text-base text-forest">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-base uppercase text-forest">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-20">
        <div className="container-page max-w-3xl">
          <SectionHeading title="Frequently Asked" accent="Questions" />
          <dl className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4">
                  <dt className="text-sm font-semibold text-forest">{f.q}</dt>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-green-600 transition-transform group-open:rotate-45"
                       fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <dd className="mt-3 text-sm leading-relaxed text-muted">{f.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
