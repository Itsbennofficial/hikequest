import type { Metadata } from "next";
import Link from "next/link";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Photo Credits",
  description:
    "Attribution for the licensed landscape photography used alongside HikeQuest's own images.",
  robots: { index: false, follow: true },
};

type Credit = { slug: string; title: string; url: string; author: string; licence: string };

/** Parsed straight from public/images/CREDITS.md, which the image fetch script
 *  writes. Keeping one source means a new photo cannot be added without its
 *  attribution appearing here. */
async function loadCredits(): Promise<Credit[]> {
  try {
    const md = await readFile(
      path.join(process.cwd(), "public", "images", "CREDITS.md"),
      "utf8",
    );
    return md
      .split("\n")
      .filter((line) => line.startsWith("| `"))
      .map((line) => {
        const cells = line.split("|").map((c) => c.trim()).filter(Boolean);
        const [slugCell, sourceCell, author, licence] = cells;
        const link = sourceCell.match(/\[(.+?)\]\((.+?)\)/);
        return {
          slug: slugCell.replace(/`/g, ""),
          title: link?.[1] ?? sourceCell,
          url: link?.[2] ?? "#",
          author,
          licence,
        };
      });
  } catch {
    return [];
  }
}

export default async function CreditsPage() {
  const credits = await loadCredits();

  return (
    <>
      <PageHero title="Photo" accent="Credits" image="gallery-amboseli"
                crumb={[{ href: "/credits", label: "Credits" }]}
                intro="Photographs of HikeQuest trips are the company's own. The landscape and wildlife images of Mount Kenya, the Mara, Amboseli, Nakuru and Hell's Gate are licensed from Wikimedia Commons and are credited below." />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="rounded-xl border border-gold bg-gold/10 p-5 text-sm leading-relaxed text-forest">
            <strong className="font-semibold">Note:</strong> the images listed here are licensed
            stock, not HikeQuest&apos;s own. The CC BY and CC BY-SA licences require that this
            attribution page stays published and linked for as long as they are in use.
          </div>

          {credits.length ? (
            <div className="mt-8 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead className="bg-sand text-left">
                  <tr>
                    {["Used as", "Source file", "Author", "Licence"].map((h) => (
                      <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-forest">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {credits.map((c) => (
                    <tr key={c.slug}>
                      <td className="px-4 py-3 font-mono text-xs text-muted">{c.slug}</td>
                      <td className="px-4 py-3">
                        <a href={c.url} target="_blank" rel="noreferrer noopener"
                           className="text-green-600 underline">
                          {c.title}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-muted">{c.author}</td>
                      <td className="px-4 py-3 text-muted">{c.licence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-8 text-sm text-muted">Credits file not found.</p>
          )}

          <p className="mt-8 text-sm text-muted">
            Merchandise images are the client&apos;s own artwork and need no attribution.{" "}
            <Link href="/merchandise" className="text-green-600 underline">See the shop</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
