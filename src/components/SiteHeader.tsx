"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { socialIcons } from "@/components/Icons";
import type { Adventure, Site } from "@/lib/types";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/adventures", label: "Adventures", hasMenu: true },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/merchandise", label: "Merchandise" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ site, adventures }: { site: Site; adventures: Adventure[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation, otherwise it stays open over the new page.
  // Adjusting state during render is the sanctioned pattern here: an effect
  // would paint the old drawer for a frame before closing it.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setSubOpen(false);
  }

  // Stop the page behind the drawer scrolling on touch devices.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar — hidden on phones, where the space is worth more. */}
      <div className="hidden bg-forest text-white/85 lg:block">
        <div className="container-page flex h-10 items-center justify-between text-[13px]">
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phoneE164}`} className="link-underline hover:text-lime">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="link-underline hover:text-lime">
              {site.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/60">Follow us</span>
            {Object.entries(site.socials).map(([key, url]) => {
              const Ico = socialIcons[key];
              return Ico ? (
                <a key={key} href={url} target="_blank" rel="noreferrer noopener"
                   aria-label={key}
                   className="grid h-6 w-6 place-items-center rounded-full bg-white/10 p-1 transition hover:bg-lime hover:text-forest">
                  <Ico />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-shadow ${
          scrolled ? "bg-white shadow-[0_6px_24px_-14px_rgba(5,40,8,0.5)]" : "bg-white"
        }`}
      >
        <div className="container-page flex h-[68px] items-center justify-between gap-4 lg:h-[84px]">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image src="/brand/logo.png" alt={`${site.name} logo`} width={64} height={64}
                   className="h-12 w-12 lg:h-16 lg:w-16" priority />
            <span className="sr-only">{site.name}</span>
            <span className="hidden font-display text-lg leading-none text-forest sm:block lg:text-xl">
              HIKEQUEST
              <span className="block font-sans text-[10px] font-medium tracking-[0.2em] text-green-500">
                {site.tagline.toUpperCase()}
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
            {NAV.map((item) => (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 px-3 py-2 text-[13px] font-semibold uppercase tracking-wide transition ${
                    isActive(item.href) ? "text-green-600" : "text-ink hover:text-green-600"
                  }`}
                >
                  {item.label}
                  {item.hasMenu && (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none"
                         stroke="currentColor" strokeWidth={2.5} aria-hidden>
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-gold" />
                  )}
                </Link>

                {item.hasMenu && (
                  <div className="invisible absolute left-0 top-full w-64 translate-y-1 rounded-xl border border-line bg-white p-2 opacity-0 shadow-lift transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {adventures.map((a) => (
                      <Link key={a.slug} href={`/adventures/${a.slug}`}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-ink transition hover:bg-sand hover:text-green-600">
                        {a.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/book"
                  className="hidden items-center gap-2 rounded-lg bg-gold px-5 py-3 text-[13px] font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark sm:inline-flex">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
                   strokeWidth={2} aria-hidden>
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
              Book now
            </Link>

            <button type="button" onClick={() => setOpen((v) => !v)}
                    aria-expanded={open} aria-controls="mobile-nav"
                    className="grid h-11 w-11 place-items-center rounded-lg border border-line text-forest xl:hidden">
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor"
                   strokeWidth={2.2} strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 xl:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-forest/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          aria-label="Mobile"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white pt-[68px] transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex-1 px-5 py-4">
            {NAV.map((item) =>
              item.hasMenu ? (
                <div key={item.href} className="border-b border-line">
                  <div className="flex items-center">
                    <Link href={item.href}
                          className="flex-1 py-4 text-base font-semibold uppercase tracking-wide text-ink">
                      {item.label}
                    </Link>
                    <button type="button" onClick={() => setSubOpen((v) => !v)}
                            aria-expanded={subOpen}
                            className="grid h-11 w-11 place-items-center text-green-600">
                      <span className="sr-only">Show adventures</span>
                      <svg viewBox="0 0 24 24" className={`h-5 w-5 transition-transform ${subOpen ? "rotate-180" : ""}`}
                           fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                  {subOpen && (
                    <div className="pb-3 pl-3">
                      {adventures.map((a) => (
                        <Link key={a.slug} href={`/adventures/${a.slug}`}
                              className="block rounded-lg px-3 py-3 text-sm font-medium text-muted hover:bg-sand hover:text-green-600">
                          {a.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.href} href={item.href}
                      className={`block border-b border-line py-4 text-base font-semibold uppercase tracking-wide ${
                        isActive(item.href) ? "text-green-600" : "text-ink"
                      }`}>
                  {item.label}
                </Link>
              ),
            )}
          </div>

          <div className="space-y-3 border-t border-line bg-sand px-5 py-5">
            <Link href="/book"
                  className="block rounded-lg bg-gold px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest">
              Book an adventure
            </Link>
            <a href={`tel:${site.phoneE164}`}
               className="block text-center text-sm font-semibold text-forest">
              {site.phone}
            </a>
            <div className="flex justify-center gap-3 pt-1">
              {Object.entries(site.socials).map(([key, url]) => {
                const Ico = socialIcons[key];
                return Ico ? (
                  <a key={key} href={url} target="_blank" rel="noreferrer noopener" aria-label={key}
                     className="grid h-10 w-10 place-items-center rounded-full bg-forest p-2.5 text-white">
                    <Ico />
                  </a>
                ) : null;
              })}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
