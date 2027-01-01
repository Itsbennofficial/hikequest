/** In a `(list)` route group so this grid skeleton covers `/events` only.
 *  Left directly in `/events` it also wrapped `/events/[slug]`, so opening a
 *  detail page flashed a grid of cards before the detail skeleton. Route groups
 *  scope the boundary without changing the URL. */
import { CardGrid, EventCardSkeleton, PageHeroSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading events">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <Bone className="h-8 w-64" />
          <CardGrid count={2} Card={EventCardSkeleton} className="mt-8 grid gap-6 lg:grid-cols-2" />
        </div>
      </section>
      <section className="bg-sand py-14 lg:py-20">
        <div className="container-page">
          <Bone className="h-8 w-56" />
          <Bone className="mt-3 h-3.5 w-[min(36rem,90%)]" />
          {/* The archive is long; four is enough to fill a fold. */}
          <CardGrid count={4} Card={EventCardSkeleton} className="mt-8 grid gap-6 lg:grid-cols-2" />
        </div>
      </section>
    </LoadingRegion>
  );
}
