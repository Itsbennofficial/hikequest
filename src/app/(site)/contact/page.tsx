import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { socialIcons } from "@/components/Icons";
import { getSite } from "@/lib/content";
import { whatsappLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call, WhatsApp or email HikeQuest Tours and Safaris to plan a hike, a safari, a road trip or a team building day in Kenya.",
};

export default async function ContactPage() {
  const site = await getSite();

  const channels = [
    {
      title: "Call us",
      value: site.phone,
      href: `tel:${site.phoneE164}`,
      note: site.hours,
    },
    {
      title: "WhatsApp",
      value: "Chat with us",
      href: whatsappLink(site.whatsapp, "Hi HikeQuest, I have a question."),
      note: "Usually the fastest way to reach us",
      external: true,
    },
    {
      title: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      note: "We reply within one working day",
    },
  ];

  return (
    <>
      <PageHero title="Get In" accent="Touch" image="gallery-amboseli"
                crumb={[{ href: "/contact", label: "Contact" }]}
                intro="Questions about a trip, a private group or an event date. Whichever way you reach us, someone answers." />

      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div className="space-y-4">
            {channels.map((c) => (
              <a key={c.title} href={c.href}
                 {...(c.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                 className="block rounded-xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-green-600 hover:shadow-lift">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">{c.title}</p>
                <p className="mt-1.5 font-display text-lg text-forest">{c.value}</p>
                <p className="mt-1 text-xs text-muted">{c.note}</p>
              </a>
            ))}

            <div className="rounded-xl border border-line bg-sand p-6">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">Where we are</p>
              <p className="mt-1.5 font-display text-lg text-forest">{site.location}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Trips leave from Narok. The exact pickup point is confirmed with your booking.
              </p>
              <div className="mt-5 flex gap-3">
                {Object.entries(site.socials).map(([key, url]) => {
                  const Ico = socialIcons[key];
                  return Ico ? (
                    <a key={key} href={url} target="_blank" rel="noreferrer noopener" aria-label={key}
                       className="grid h-10 w-10 place-items-center rounded-full bg-forest p-2.5 text-white transition hover:bg-green-600">
                      <Ico />
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="pb-14 lg:pb-20">
        <div className="container-page">
          <div className="overflow-hidden rounded-xl border border-line">
            <iframe
              title="Map showing Narok, Kenya"
              src="https://www.openstreetmap.org/export/embed.html?bbox=35.80%2C-1.15%2C35.94%2C-1.02&layer=mapnik&marker=-1.087500%2C35.869167"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0"
            />
          </div>
          <p className="mt-3 text-xs text-muted">
            HikeQuest has not yet supplied a street address, so this map is centred on Narok.
            It will be replaced with the exact office location once confirmed.
          </p>
        </div>
      </section>
    </>
  );
}
