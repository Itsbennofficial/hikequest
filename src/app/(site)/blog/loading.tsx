import { CardGrid, PageHeroSkeleton, PostCardSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion, TextLines } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading the journal">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          {/* The lead post runs two-up on desktop. */}
          <div aria-hidden className="grid overflow-hidden rounded-xl border border-line bg-white shadow-card md:grid-cols-2">
            <Bone className="aspect-[16/10] rounded-none md:aspect-auto md:min-h-[320px]" />
            <div className="flex flex-col justify-center p-7 lg:p-10">
              <Bone className="h-2.5 w-44" />
              <Bone className="mt-4 h-8 w-5/6" />
              <TextLines lines={3} className="mt-4" />
              <Bone className="mt-5 h-4 w-32" />
            </div>
          </div>
          <CardGrid count={2} Card={PostCardSkeleton}
                    className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>
    </LoadingRegion>
  );
}
