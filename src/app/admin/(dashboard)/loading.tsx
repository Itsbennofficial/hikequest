import { Bone, LoadingRegion } from "@/components/skeletons/primitives";

/** One loader for every dashboard section. They share a shape — heading, a row
 *  of filter pills, then either a table or a stack of editor rows — so a single
 *  segment-level loader covers all of them without pretending to know which. */
export default function Loading() {
  return (
    <LoadingRegion label="Loading dashboard">
      <Bone className="h-8 w-56" />
      <Bone className="mt-3 h-3.5 w-[min(34rem,90%)]" />

      <div aria-hidden className="mt-6 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Bone key={i} className="h-10 w-24" />
        ))}
      </div>

      <div aria-hidden className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
        <div className="bg-sand px-4 py-3">
          <Bone className="h-3 w-full" />
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border-t border-line px-4 py-4">
            <Bone className="h-4 w-full" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}
