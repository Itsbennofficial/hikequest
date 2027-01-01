import { Suspense } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteFooterSkeleton, SiteHeaderSkeleton } from "@/components/skeletons/chrome";
import { StructuredData } from "@/components/StructuredData";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getAdventures, getSite } from "@/lib/content";
import { SITE_URL } from "@/lib/env";

/** Header, footer and the organisation schema all need the same two queries.
 *  They live in their own async components so the layout itself never awaits:
 *  if it did, the page's own loading skeleton could not paint until the site
 *  settings had come back, which on this host is most of a second. */

async function Chrome({ part }: { part: "header" | "footer" }) {
  const [site, adventures] = await Promise.all([getSite(), getAdventures()]);

  if (part === "header") {
    const organisation = {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: site.name,
      alternateName: site.shortName,
      slogan: site.tagline,
      description: site.about,
      url: SITE_URL,
      logo: new URL("/brand/logo.png", SITE_URL).toString(),
      image: new URL("/og-image.jpg", SITE_URL).toString(),
      telephone: site.phoneE164,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Narok", addressCountry: "KE" },
      areaServed: { "@type": "Country", name: "Kenya" },
      openingHours: "Mo-Sa 08:00-18:00",
      sameAs: Object.values(site.socials).filter(Boolean),
      makesOffer: adventures.map((a) => ({
        "@type": "Offer",
        name: a.title,
        description: a.summary,
        price: a.priceKsh,
        priceCurrency: "KES",
        url: new URL(`/adventures/${a.slug}`, SITE_URL).toString(),
      })),
    };

    return (
      <>
        <StructuredData data={organisation} />
        <SiteHeader site={site} adventures={adventures} />
      </>
    );
  }

  return (
    <>
      <SiteFooter site={site} adventures={adventures} />
      <WhatsAppButton number={site.whatsapp} />
    </>
  );
}

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#main"
         className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <Suspense fallback={<SiteHeaderSkeleton />}>
        <Chrome part="header" />
      </Suspense>
      <main id="main" className="flex-1">{children}</main>
      <Suspense fallback={<SiteFooterSkeleton />}>
        <Chrome part="footer" />
      </Suspense>
    </>
  );
}
