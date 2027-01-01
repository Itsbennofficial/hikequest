import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/Icons";
import { formatPrice, hasPrice, imageAlt, imageSrc } from "@/lib/format";
import type { Adventure } from "@/lib/types";

export function AdventureCard({ adventure }: { adventure: Adventure }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageSrc(adventure.image, 800)}
          alt={imageAlt(adventure.image, adventure.title)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-green-600 p-2.5 text-white shadow-card">
          <Icon name={adventure.icon} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg uppercase text-forest">{adventure.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{adventure.summary}</p>

        <p className="mt-4 text-sm font-semibold text-green-600">
          {formatPrice(adventure.priceKsh, adventure.priceToKsh, Boolean(adventure.priceNote))}
          {hasPrice(adventure.priceKsh) && (
            <span className="ml-1 font-normal text-muted">per person</span>
          )}
        </p>

        <div className="mt-4 flex gap-2">
          <Link href={`/book?adventure=${adventure.slug}`}
                className="flex-1 rounded-lg bg-green-700 px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600">
            Book now
          </Link>
          <Link href={`/adventures/${adventure.slug}`}
                className="rounded-lg border border-line px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-forest transition hover:border-green-600 hover:text-green-600">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
