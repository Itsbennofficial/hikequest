import type { Metadata } from "next";
import Link from "next/link";

import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { getGallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs from HikeQuest trips across Kenya: Mount Kenya, the Ngong Hills, Hell's Gate, the Maasai Mara, Amboseli and Lake Nakuru.",
};

export default async function GalleryPage() {
  const gallery = await getGallery();

  return (
    <>
      <PageHero title="Adventure" accent="Gallery" image="hq-waterfall-group"
                crumb={[{ href: "/gallery", label: "Gallery" }]}
                intro="Every place on this page is somewhere we run trips. Tap any photo to see it full size." />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <GalleryGrid items={gallery} />
          <p className="mt-10 text-center text-sm text-muted">
            Trip photographs are HikeQuest&apos;s own. The landscape shots of Mount Kenya,
            the Mara, Amboseli and Nakuru are licensed stock of those places.{" "}
            <Link href="/credits" className="font-semibold text-green-600 underline">See the credits</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
