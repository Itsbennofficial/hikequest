/** In a `(list)` route group so this grid skeleton covers `/adventures` only.
 *  Left directly in `/adventures` it also wrapped `/adventures/[slug]`, so opening a
 *  detail page flashed a grid of cards before the detail skeleton. Route groups
 *  scope the boundary without changing the URL. */
import {
  AdventureCardSkeleton, CardGrid, FilterPillsSkeleton, PageHeroSkeleton,
} from "@/components/skeletons/blocks";
import { LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading adventures">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <FilterPillsSkeleton count={5} />
          {/* Eight, because that is how many adventures there are. */}
          <CardGrid count={8} Card={AdventureCardSkeleton}
                    className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>
    </LoadingRegion>
  );
}
