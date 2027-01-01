import { Bone, BoneDark, LoadingRegion, TextLines } from "@/components/skeletons/primitives";

export default function Loading() {
  return (
    <LoadingRegion label="Loading post">
      <section aria-hidden className="relative isolate overflow-hidden bg-forest">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <BoneDark className="h-3 w-40" />
          <BoneDark className="mt-4 h-12 w-[min(34rem,90%)] sm:h-16" />
          <BoneDark className="mt-4 h-4 w-56" />
        </div>
      </section>
      <section className="py-14 lg:py-20">
        <div aria-hidden className="container-page max-w-3xl">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={i ? "mt-8" : ""}>
              <Bone className="h-6 w-2/5" />
              <TextLines lines={4} className="mt-4" />
            </div>
          ))}
        </div>
      </section>
    </LoadingRegion>
  );
}
