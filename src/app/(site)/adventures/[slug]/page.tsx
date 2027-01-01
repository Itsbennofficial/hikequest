import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdventureCard } from "@/components/AdventureCard";
import { getAdventure, getAdventures, getSite } from "@/lib/content";
import { formatPrice, hasPrice, imageAlt, imageSrc, whatsappLink } from "@/lib/format";

export async function generateStaticParams() {
  return (await getAdventures()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  props: PageProps<"/adventures/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const adventure = await getAdventure(slug);
  if (!adventure) return { title: "Adventure not found" };

  return {
    title: adventure.title,
    description: `${adventure.summary} ${formatPrice(adventure.priceKsh, adventure.priceToKsh, Boolean(adventure.priceNote))} with HikeQuest Tours and Safaris.`,
    openGraph: { images: [imageSrc(adventure.image)] },
  };
}

export default async function AdventureDetailPage(props: PageProps<"/adventures/[slug]">) {
  const { slug } = await props.params;
  const [adventure, all, site] = await Promise.all([
    getAdventure(slug), getAdventures(), getSite(),
  ]);

  if (!adventure) notFound();

  const others = all.filter((a) => a.slug !== adventure.slug).slice(0, 3);
  const facts = [
    ["Duration", adventure.duration],
    ["Difficulty", adventure.difficulty],
    ["Group size", adventure.groupSize],
    ["Where", adventure.location],
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image src={imageSrc(adventure.image)} alt={imageAlt(adventure.image, adventure.title)}
               fill sizes="100vw" className="-z-10 object-cover" preload />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/94 via-forest/78 to-forest/45" />
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-lime">Home</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden>/</span>
                <Link href="/adventures" className="hover:text-lime">Adventures</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden>/</span>
                <span className="text-white/80">{adventure.title}</span></li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2rem,7vw,3.5rem)] uppercase text-white">
            {adventure.title}
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] text-white/85 sm:text-lg">{adventure.summary}</p>
          <p className="mt-6 inline-flex items-baseline gap-2 rounded-lg bg-gold px-5 py-3 font-display text-xl text-forest">
            {formatPrice(adventure.priceKsh, adventure.priceToKsh, Boolean(adventure.priceNote))}
            {hasPrice(adventure.priceKsh) && (
              <span className="font-sans text-xs font-semibold uppercase">per person</span>
            )}
          </p>
          {adventure.priceNote && (
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
              {adventure.priceNote}
            </p>
          )}
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <div>
            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-line bg-sand p-5 sm:grid-cols-4">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-green-600">{label}</dt>
                  <dd className="mt-1 text-sm text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="prose-trail mt-10 text-[15px] text-muted">
              {adventure.description.split("\n\n").map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>

            {adventure.highlights.length > 0 && (
              <>
                <h2 className="mt-12 font-display text-xl uppercase text-forest">
                  Where this takes you
                </h2>
                <ul className="mt-5 space-y-4">
                  {adventure.highlights.map((h) => (
                    <li key={h.name} className="rounded-xl border border-line bg-white p-5 shadow-card">
                      <h3 className="font-display text-base uppercase text-green-600">{h.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{h.detail}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <h2 className="font-display text-lg uppercase text-forest">What is included</h2>
              <ul className="mt-4 space-y-3">
                {adventure.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-green-600"
                         fill="none" stroke="currentColor" strokeWidth={2.6} aria-hidden>
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href={`/book?adventure=${adventure.slug}`}
                    className="mt-6 block rounded-lg bg-gold px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
                Book this adventure
              </Link>
              <a href={whatsappLink(site.whatsapp, `Hi HikeQuest, I would like to ask about the ${adventure.title} trip.`)}
                 target="_blank" rel="noreferrer noopener"
                 className="mt-3 block rounded-lg border border-line px-5 py-4 text-center text-sm font-bold uppercase tracking-wide text-forest transition hover:border-green-600 hover:text-green-600">
                Ask on WhatsApp
              </a>
              <p className="mt-4 text-center text-xs text-muted">
                Or call <a href={`tel:${site.phoneE164}`} className="font-semibold text-forest">{site.phone}</a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-sand py-14 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-2xl uppercase text-forest">
              Other <span className="text-lime">adventures</span>
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((a) => <AdventureCard key={a.slug} adventure={a} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
