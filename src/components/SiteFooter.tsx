import Image from "next/image";
import Link from "next/link";

import { socialIcons } from "@/components/Icons";
import type { Adventure, Site } from "@/lib/types";

export function SiteFooter({ site, adventures }: { site: Site; adventures: Adventure[] }) {
  return (
    <footer className="mt-auto bg-forest text-white/80">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/brand/logo.png" alt="" width={56} height={56} className="h-14 w-14" />
            <span className="font-display text-xl leading-tight text-white">
              HIKEQUEST
              <span className="block font-sans text-[10px] tracking-[0.2em] text-lime">
                {site.tagline.toUpperCase()}
              </span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed">{site.about}</p>
          <div className="mt-5 flex gap-3">
            {Object.entries(site.socials).map(([key, url]) => {
              const Ico = socialIcons[key];
              return Ico ? (
                <a key={key} href={url} target="_blank" rel="noreferrer noopener" aria-label={key}
                   className="grid h-9 w-9 place-items-center rounded-full bg-white/10 p-2 transition hover:bg-lime hover:text-forest">
                  <Ico />
                </a>
              ) : null;
            })}
          </div>
        </div>

        <nav aria-label="Adventures">
          <h2 className="font-display text-base uppercase tracking-wide text-white">Adventures</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {adventures.map((a) => (
              <li key={a.slug}>
                <Link href={`/adventures/${a.slug}`} className="link-underline hover:text-lime">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="font-display text-base uppercase tracking-wide text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/about", "About us"],
              ["/events", "Events"],
              ["/gallery", "Gallery"],
              ["/merchandise", "Merchandise"],
              ["/blog", "Blog"],
              ["/contact", "Contact"],
              ["/credits", "Photo credits"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-underline hover:text-lime">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-base uppercase tracking-wide text-white">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${site.phoneE164}`} className="link-underline hover:text-lime">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link-underline break-all hover:text-lime">
                {site.email}
              </a>
            </li>
            <li>{site.location}</li>
            <li className="text-white/60">{site.hours}</li>
          </ul>
          <Link href="/book"
                className="mt-6 inline-block rounded-lg bg-gold px-5 py-3 text-[13px] font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
            Book an adventure
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
