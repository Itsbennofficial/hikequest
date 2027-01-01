import Image from "next/image";
import Link from "next/link";

import { imageSrc } from "@/lib/format";

export function PageHero({
  title,
  accent,
  intro,
  image,
  crumb,
}: {
  title: string;
  accent?: string;
  intro?: string;
  image: string;
  crumb?: { href: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={imageSrc(image)} alt="" fill sizes="100vw" className="-z-10 object-cover" preload />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/94 via-forest/80 to-forest/55" />
      <div className="container-page py-16 sm:py-20 lg:py-24">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-lime">Home</Link></li>
              {crumb.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link href={c.href} className="hover:text-lime">{c.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="font-display text-[clamp(2rem,7vw,3.5rem)] uppercase text-white">
          {title} {accent && <span className="text-lime">{accent}</span>}
        </h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-lg">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
