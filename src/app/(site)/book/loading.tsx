import { PageHeroSkeleton } from "@/components/skeletons/blocks";
import { Bone, LoadingRegion } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading the booking form">
      <PageHeroSkeleton />
      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div aria-hidden className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={i ? "mt-5" : ""}>
                <Bone className="h-2.5 w-28" />
                <Bone className="mt-1.5 h-11 w-full" />
              </div>
            ))}
            <Bone className="mt-5 h-24 w-full" />
            <Bone className="mt-6 h-16 w-full" />
            <Bone className="mt-6 h-12 w-full" />
          </div>
          <aside aria-hidden className="rounded-xl border border-line bg-sand p-7">
            <Bone className="h-5 w-44" />
            <div className="mt-5 space-y-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3">
                  <Bone className="h-7 w-7 shrink-0 rounded-full" />
                  <div className="flex-1">
                    <Bone className="h-4 w-32" />
                    <Bone className="mt-2 h-3 w-full" />
                    <Bone className="mt-1.5 h-3 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </LoadingRegion>
  );
}
