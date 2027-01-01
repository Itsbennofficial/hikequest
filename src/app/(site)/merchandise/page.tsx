import type { Metadata } from "next";
import Image from "next/image";

import { MerchImage } from "@/components/MerchImage";
import { PageHero } from "@/components/PageHero";
import { getMerchandise, getSite } from "@/lib/content";
import { formatPrice, hasPrice, imageAlt, imageSrc, whatsappLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Merchandise",
  description:
    "The HikeQuest polo shirt and t-shirt, badged front and back. Order over WhatsApp and collect at the next trip.",
};

export default async function MerchandisePage() {
  const [items, site] = await Promise.all([getMerchandise(), getSite()]);

  return (
    <>
      <PageHero title="HikeQuest" accent="Merchandise" image="gallery-chyulu-sunset"
                crumb={[{ href: "/merchandise", label: "Merchandise" }]}
                intro="The kit the crew actually wears. Order on WhatsApp and pick yours up at the next trip, or arrange delivery from Narok." />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {items.map((item) => (
              <article key={item.slug}
                       className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                <div className="relative">
                  <MerchImage front={item.image} back={item.imageBack} name={item.name} />
                  {!item.inStock && (
                    <span className="absolute left-3 top-3 rounded-full bg-forest/90 px-3 py-1 text-[11px] font-bold uppercase text-white">
                      Out of stock
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-base uppercase text-forest">{item.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>

                  {item.sizes.length > 0 && (
                    <p className="mt-3 text-xs text-muted">
                      <span className="font-semibold text-forest">Sizes:</span> {item.sizes.join(", ")}
                    </p>
                  )}

                  <p className="mt-3 font-display text-lg text-green-600">
                    {formatPrice(item.priceKsh)}
                  </p>

                  <a href={whatsappLink(site.whatsapp, hasPrice(item.priceKsh)
                        ? `Hi HikeQuest, I would like to order the ${item.name} (${formatPrice(item.priceKsh)}). My size is `
                        : `Hi HikeQuest, how much is the ${item.name}, and is it available in my size?`)}
                     target="_blank" rel="noreferrer noopener"
                     className={`mt-4 rounded-lg px-4 py-3 text-center text-xs font-bold uppercase tracking-wide transition ${
                       item.inStock
                         ? "bg-green-700 text-white hover:bg-green-600"
                         : "pointer-events-none bg-line text-muted"
                     }`}>
                    {item.inStock ? "Order on WhatsApp" : "Out of stock"}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Everything above is a rendered mockup. This is a photograph of the
              real printed garment, which is the only thing that proves it
              exists. It sits outside the product cards deliberately: it shows
              the khaki shirt only, so the black one would have no equivalent
              third view in the Front/Back toggle. */}
          <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-xl bg-forest sm:grid-cols-[minmax(0,0.9fr)_1fr]">
            <div className="relative aspect-square sm:aspect-[4/5]">
              <Image src={imageSrc("hq-shirt-worn", 800)}
                     alt={imageAlt("hq-shirt-worn", "A HikeQuest guide wearing the branded shirt")}
                     fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="p-7 sm:pr-9">
              <h2 className="font-display text-xl uppercase text-white sm:text-2xl">
                Worn on <span className="text-lime">every trip</span>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                This is the kit, on the trail rather than on a mockup. The crew
                wears it on every hike, ride and camp we run, so you will spot it
                at the pickup point.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 rounded-xl border border-line bg-sand p-7 sm:grid-cols-3">
            {[
              ["How to order", "Send us a WhatsApp message with the item and your size. We confirm stock then send M-Pesa details."],
              ["Collection", "Pick up at the next trip you are booked on, or collect in Narok by arrangement."],
              ["Delivery", "Countrywide delivery through the usual courier services at cost."],
            ].map(([title, body]) => (
              <div key={title}>
                <h2 className="font-display text-base uppercase text-forest">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>


        </div>
      </section>
    </>
  );
}
