import { AdventureCardSkeleton, CardGrid } from "@/components/skeletons/blocks";
import { Bone, BoneDark, LoadingRegion, TextLines } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading adventure">
      <section aria-hidden className="relative isolate overflow-hidden bg-forest">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="mb-4 flex gap-2">
            <BoneDark className="h-3 w-12" />
            <BoneDark className="h-3 w-20" />
          </div>
          <BoneDark className="h-12 w-[min(28rem,85%)] sm:h-16" />
          <BoneDark className="mt-4 h-4 w-[min(32rem,90%)]" />
          <BoneDark className="mt-6 h-14 w-56" />
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <div>
            {/* The four-up spec table. */}
            <div aria-hidden className="grid grid-cols-2 gap-4 rounded-xl border border-line bg-sand p-5 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i}>
                  <Bone className="h-2.5 w-16" />
                  <Bone className="mt-1.5 h-4 w-24" />
                </div>
              ))}
            </div>
            <TextLines lines={4} className="mt-8" />
            <TextLines lines={4} className="mt-5" />
            <Bone className="mt-10 h-6 w-48" />
            <div aria-hidden className="mt-5 space-y-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i}>
                  <Bone className="h-4 w-40" />
                  <TextLines lines={2} className="mt-2" />
                </div>
              ))}
            </div>
          </div>
          <aside aria-hidden className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <Bone className="h-5 w-36" />
              <div className="mt-4 space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Bone key={i} className="h-3.5 w-full" />
                ))}
              </div>
              <Bone className="mt-6 h-12 w-full" />
              <Bone className="mt-3 h-12 w-full" />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-sand py-14 lg:py-20">
        <div className="container-page">
          <Bone className="h-8 w-64" />
          <CardGrid count={3} Card={AdventureCardSkeleton}
                    className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>
    </LoadingRegion>
  );
}
