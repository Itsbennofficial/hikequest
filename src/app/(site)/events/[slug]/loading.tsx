import { Bone, BoneDark, LoadingRegion, TextLines } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading event">
      <section aria-hidden className="relative isolate overflow-hidden bg-forest">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="mb-4 flex gap-2">
            <BoneDark className="h-3 w-12" />
            <BoneDark className="h-3 w-16" />
          </div>
          <BoneDark className="h-7 w-28 rounded-full" />
          <BoneDark className="mt-4 h-12 w-[min(30rem,85%)] sm:h-16" />
          <BoneDark className="mt-3 h-4 w-64" />
          <BoneDark className="mt-3 h-4 w-72" />
          {/* The countdown tiles. */}
          <div className="mt-7 flex max-w-sm gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <BoneDark key={i} className="h-16 flex-1" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <div>
            <Bone className="h-6 w-52" />
            <TextLines lines={4} className="mt-4" />
            <Bone className="mt-10 h-6 w-48" />
            <div aria-hidden className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <Bone key={i} className="h-4 w-full" />
              ))}
            </div>
            {/* The poster block: portrait artwork on a dark panel. */}
            <Bone className="mt-10 h-6 w-40" />
            <div aria-hidden className="mt-5 rounded-xl bg-forest p-3">
              <Bone className="skeleton-on-dark mx-auto aspect-[1153/1600] w-full max-w-lg" />
            </div>
          </div>
          <aside aria-hidden className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex justify-between gap-4 border-b border-line pb-3">
                    <Bone className="h-2.5 w-24" />
                    <Bone className="h-3.5 w-28" />
                  </div>
                ))}
              </div>
              <Bone className="mt-4 h-14 w-full" />
              <Bone className="mt-4 h-14 w-full" />
              <Bone className="mt-3 h-14 w-full" />
            </div>
          </aside>
        </div>
      </section>
    </LoadingRegion>
  );
}
