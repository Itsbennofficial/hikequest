import { CardGrid, MerchCardSkeleton, PageHeroSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading merchandise">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <CardGrid count={2} Card={MerchCardSkeleton}
                    className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2" />
          {/* The worn-shirt band. */}
          <div aria-hidden className="mt-12 grid items-center gap-8 overflow-hidden rounded-xl bg-forest sm:grid-cols-[minmax(0,0.9fr)_1fr]">
            <Bone className="aspect-square rounded-none sm:aspect-[4/5]" />
            <div className="p-7">
              <Bone className="skeleton-on-dark h-7 w-56" />
              <div className="mt-4 space-y-2.5">
                <Bone className="skeleton-on-dark h-3.5 w-full" />
                <Bone className="skeleton-on-dark h-3.5 w-4/5" />
              </div>
            </div>
          </div>
          <div aria-hidden className="mt-12 grid gap-6 rounded-xl border border-line bg-sand p-7 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i}>
                <Bone className="h-5 w-32" />
                <div className="mt-3 space-y-2">
                  <Bone className="h-3 w-full" />
                  <Bone className="h-3 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LoadingRegion>
  );
}
