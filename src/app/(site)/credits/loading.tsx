import { PageHeroSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading credits">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <Bone aria-hidden className="h-20 w-full" />
          <div aria-hidden className="mt-8 overflow-hidden rounded-xl border border-line">
            <div className="bg-sand p-4"><Bone className="h-3 w-full" /></div>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border-t border-line p-4">
                <Bone className="h-3.5 w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </LoadingRegion>
  );
}
