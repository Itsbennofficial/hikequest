import {
  AdventureCardSkeleton, CardGrid, PostCardSkeleton, SectionHeadingSkeleton,
} from "@/components/skeletons/blocks";
import { Bone, BoneDark, LoadingRegion, TextLines } from "@/components/skeletons/primitives";

/** The home page skeleton.
 *
 *  It lives in a `(home)` route group, not directly in `(site)`, and that is
 *  deliberate: a `loading.tsx` covers its segment *and every segment nested
 *  under it*. Sitting in `(site)` it became the fallback for the whole site, so
 *  a cold load of /adventures showed the home hero skeleton before the
 *  adventures one. The group scopes it to `/` alone without changing the URL. */
export default function Loading() {
  return (
    <LoadingRegion label="Loading HikeQuest">
      <section aria-hidden className="relative isolate overflow-hidden bg-forest">
        <div className="container-page flex min-h-[68vh] flex-col justify-center py-20">
          <BoneDark className="h-3 w-[min(28rem,80%)]" />
          <BoneDark className="mt-6 h-12 w-[min(30rem,85%)] sm:h-16" />
          <BoneDark className="mt-3 h-12 w-[min(34rem,90%)] sm:h-16" />
          <div className="mt-6 max-w-xl space-y-2.5">
            <BoneDark className="h-4 w-full" />
            <BoneDark className="h-4 w-3/4" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <BoneDark className="h-14 w-52" />
            <BoneDark className="h-14 w-52" />
          </div>
        </div>
        {/* Stats bar, overlapping the hero base as in the mockup. */}
        <div className="border-t border-white/10">
          <div className="container-page grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <BoneDark className="h-8 w-20" />
                <BoneDark className="mt-2 h-3 w-32" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <Bone className="h-8 w-56" />
              <TextLines lines={4} className="mt-4" />
              <Bone className="mt-6 aspect-[16/10] w-full" />
              <Bone className="mt-6 h-12 w-40" />
            </div>
            <ul aria-hidden className="space-y-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <li key={i} className="flex gap-4">
                  <Bone className="h-12 w-12 shrink-0 rounded-full" />
                  <div className="flex-1">
                    <Bone className="h-4 w-32" />
                    <TextLines lines={2} className="mt-2" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {/* The featured event aside, poster-shaped. */}
          <aside aria-hidden className="overflow-hidden rounded-xl border-2 border-green-600 bg-white shadow-card">
            <div className="flex items-center justify-between gap-3 p-4">
              <Bone className="h-4 w-32" />
              <div className="flex gap-1.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Bone key={i} className="h-12 w-12" />
                ))}
              </div>
            </div>
            <Bone className="aspect-[1153/1600] w-full rounded-none" />
            <div className="flex items-center justify-between gap-3 p-4">
              <Bone className="h-4 w-32" />
              <Bone className="h-10 w-32" />
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-page">
          <SectionHeadingSkeleton />
          <CardGrid count={6} Card={AdventureCardSkeleton}
                    className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Bone className="h-8 w-64" />
            <Bone className="h-12 w-44" />
          </div>
          <div aria-hidden className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Bone key={i} className="aspect-[4/3] w-full" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-page">
          <SectionHeadingSkeleton />
          <div aria-hidden className="mt-10 grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <figure key={i} className="rounded-xl border border-line bg-white p-6 shadow-card">
                <Bone className="h-4 w-24" />
                <TextLines lines={4} className="mt-4" />
                <div className="mt-5 border-t border-line pt-4">
                  <Bone className="h-4 w-28" />
                  <Bone className="mt-1.5 h-3 w-20" />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Bone className="h-8 w-72" />
            <Bone className="h-4 w-24" />
          </div>
          <CardGrid count={3} Card={PostCardSkeleton} className="mt-8 grid gap-5 md:grid-cols-3" />
        </div>
      </section>
    </LoadingRegion>
  );
}
