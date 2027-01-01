import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/PageHero";
import { getPosts } from "@/lib/content";
import { formatDate, imageAlt, imageSrc } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides to hiking, cycling and camping in Kenya, written by the HikeQuest team.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero title="Trail" accent="Journal" image="blog-aberdares"
                crumb={[{ href: "/blog", label: "Blog" }]}
                intro="What to carry, where to go and what the climb is actually like. Written from trips we have run rather than copied off a brochure." />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          {lead && (
            <Link href={`/blog/${lead.slug}`}
                  className="group grid overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:shadow-lift md:grid-cols-2">
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px]">
                <Image src={imageSrc(lead.image)} alt={imageAlt(lead.image, lead.title)} fill
                       sizes="(max-width: 768px) 100vw, 50vw"
                       className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-7 lg:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">
                  Latest · {lead.category} · {formatDate(lead.publishedAt)}
                </p>
                <h2 className="mt-3 font-display text-2xl uppercase leading-tight text-forest">
                  {lead.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{lead.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-green-600">
                  Read the post
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <article key={p.slug}
                         className="group overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                  <Link href={`/blog/${p.slug}`}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={imageSrc(p.image, 800)} alt={imageAlt(p.image, p.title)} fill
                             sizes="(max-width: 640px) 100vw, 33vw"
                             className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">
                        {p.category} · {formatDate(p.publishedAt)}
                      </p>
                      <h2 className="mt-2 font-display text-base uppercase leading-snug text-forest">
                        {p.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
