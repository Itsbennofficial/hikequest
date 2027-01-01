import { CardGrid, FilterPillsSkeleton, GalleryTileSkeleton, PageHeroSkeleton } from "@/components/skeletons/blocks";
import { LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading gallery">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <FilterPillsSkeleton count={6} />
          <CardGrid count={9} Card={GalleryTileSkeleton}
                    className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>
    </LoadingRegion>
  );
}
