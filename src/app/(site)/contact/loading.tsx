import { PageHeroSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading contact details">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div aria-hidden className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-line p-6">
                <Bone className="h-2.5 w-20" />
                <Bone className="mt-2 h-5 w-48" />
                <Bone className="mt-2 h-3 w-40" />
              </div>
            ))}
            <div className="rounded-xl border border-line bg-sand p-6">
              <Bone className="h-2.5 w-24" />
              <Bone className="mt-2 h-6 w-36" />
              <Bone className="mt-3 h-3 w-full" />
              <div className="mt-5 flex gap-3">
                {Array.from({ length: 3 }).map((_, j) => (
                  <Bone key={j} className="h-10 w-10 rounded-full" />
                ))}
              </div>
            </div>
          </div>
          <div aria-hidden className="rounded-xl border border-line bg-white p-6 sm:p-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={i ? "mt-5" : ""}>
                <Bone className="h-2.5 w-24" />
                <Bone className="mt-1.5 h-11 w-full" />
              </div>
            ))}
            <Bone className="mt-5 h-28 w-full" />
            <Bone className="mt-5 h-12 w-full" />
          </div>
        </div>
      </section>
      <section className="pb-14 lg:pb-20">
        <div className="container-page">
          <Bone aria-hidden className="h-[380px] w-full" />
        </div>
      </section>
    </LoadingRegion>
  );
}
