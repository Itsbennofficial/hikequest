import { PageHeroSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion, TextLines } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading about HikeQuest">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Bone aria-hidden className="aspect-[4/3] w-full" />
          <div>
            <Bone className="h-8 w-56" />
            <TextLines lines={5} className="mt-5" />
            <TextLines lines={4} className="mt-5" />
          </div>
        </div>
      </section>
      <section className="bg-sand py-14 lg:py-20">
        <div aria-hidden className="container-page grid gap-6 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-line bg-white p-6">
              <Bone className="h-12 w-12 rounded-full" />
              <Bone className="mt-4 h-5 w-32" />
              <TextLines lines={3} className="mt-3" />
            </div>
          ))}
        </div>
      </section>
    </LoadingRegion>
  );
}
