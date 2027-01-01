import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { StructuredData } from "@/components/StructuredData";
import { getPost, getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { formatDate, imageAlt, imageSrc } from "@/lib/format";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      images: [imageSrc(post.image)],
      publishedTime: post.publishedAt,
    },
  };
}

/** The seeded posts use a deliberately small subset of markdown: blank-line
 *  paragraphs and `## ` headings. Anything richer belongs in the admin editor
 *  rather than in a regex here. */
function renderBody(body: string) {
  return body.split("\n\n").map((block) => {
    const text = block.trim();
    if (!text) return null;
    if (text.startsWith("## ")) {
      return <h2 key={text.slice(0, 40)}>{text.slice(3)}</h2>;
    }
    return <p key={text.slice(0, 40)}>{text}</p>;
  });
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);

  if (!post) notFound();

  const more = all.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: new URL(imageSrc(post.image), SITE_URL).toString(),
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "HikeQuest Tours and Safaris",
      logo: { "@type": "ImageObject", url: new URL("/brand/logo.png", SITE_URL).toString() },
    },
    mainEntityOfPage: new URL(`/blog/${post.slug}`, SITE_URL).toString(),
  };

  return (
    <>
      <StructuredData data={schema} />
      <section className="relative isolate overflow-hidden">
        <Image src={imageSrc(post.image)} alt={imageAlt(post.image, post.title)} fill
               sizes="100vw" className="-z-10 object-cover" preload />
        <div className="absolute inset-0 -z-10 bg-forest/85" />
        <div className="container-page py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-lime">Home</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden>/</span>
                <Link href="/blog" className="hover:text-lime">Blog</Link></li>
            </ol>
          </nav>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-lime">
            {post.category} · {formatDate(post.publishedAt)} · {post.author}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.8rem,5.5vw,3rem)] uppercase leading-tight text-white">
            {post.title}
          </h1>
        </div>
      </section>

      <article className="py-14 lg:py-20">
        <div className="container-page max-w-3xl">
          <p className="border-l-4 border-lime pl-5 text-lg leading-relaxed text-forest">
            {post.excerpt}
          </p>
          <div className="prose-trail mt-10 text-[15px] text-muted">{renderBody(post.body)}</div>

          <div className="mt-12 rounded-xl bg-forest p-7 text-center">
            <h2 className="font-display text-xl uppercase text-white">
              Want to walk it <span className="text-lime">with us?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
              We run these routes most weekends. Pick a date and we will handle transport, entry fees and the guide.
            </p>
            <Link href="/adventures"
                  className="mt-5 inline-block rounded-lg bg-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
              See our adventures
            </Link>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-sand py-14 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-2xl uppercase text-forest">
              More from the <span className="text-lime">journal</span>
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}
                      className="group overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={imageSrc(p.image, 800)} alt="" fill sizes="33vw"
                           className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">
                      {formatDate(p.publishedAt)}
                    </p>
                    <h3 className="mt-2 font-display text-base uppercase leading-snug text-forest">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
