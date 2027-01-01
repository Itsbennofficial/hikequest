/** Skeletons for the header and footer.
 *
 *  These exist so the page body can stream before the site chrome has been
 *  fetched. They mirror the real bars' heights exactly — chrome that changes
 *  height when it loads would shove the whole page down, which is worse than
 *  showing nothing.
 */
import { BoneDark } from "@/components/skeletons/primitives";

export function SiteHeaderSkeleton() {
  return (
    <div aria-hidden>
      {/* Utility bar: 2.5rem, desktop only, matching SiteHeader. */}
      <div className="hidden bg-forest lg:block">
        <div className="container-page flex h-10 items-center justify-between">
          <div className="flex gap-6">
            <BoneDark className="h-3 w-24" />
            <BoneDark className="h-3 w-40" />
          </div>
          <div className="flex items-center gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <BoneDark key={i} className="h-6 w-6 rounded-full" />
            ))}
          </div>
        </div>
      </div>

      {/* Main bar. Heights copied from SiteHeader: h-[68px], lg:h-[84px].
          If those change, change these — chrome that resizes on load shoves
          the whole page down. */}
      <div className="bg-white">
        <div className="container-page flex h-[68px] items-center justify-between gap-4 lg:h-[84px]">
          <div className="flex items-center gap-3">
            <div className="skeleton h-14 w-14 rounded-full" />
            <div>
              <div className="skeleton h-5 w-32" />
              <div className="skeleton mt-1.5 h-2 w-24" />
            </div>
          </div>
          <div className="hidden gap-6 xl:flex">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton h-3 w-16" />
            ))}
          </div>
          <div className="skeleton h-12 w-32 xl:h-12 xl:w-40" />
        </div>
      </div>
    </div>
  );
}

export function SiteFooterSkeleton() {
  return (
    <footer aria-hidden className="mt-auto bg-forest">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <BoneDark className="h-14 w-14 rounded-full" />
            <BoneDark className="h-6 w-32" />
          </div>
          <div className="mt-5 space-y-2">
            <BoneDark className="h-3 w-full" />
            <BoneDark className="h-3 w-full" />
            <BoneDark className="h-3 w-2/3" />
          </div>
          <div className="mt-5 flex gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <BoneDark key={i} className="h-9 w-9 rounded-full" />
            ))}
          </div>
        </div>
        {Array.from({ length: 3 }).map((_, col) => (
          <div key={col}>
            <BoneDark className="h-4 w-28" />
            <div className="mt-4 space-y-2.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <BoneDark key={i} className="h-3 w-24" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5">
          <BoneDark className="h-3 w-64" />
        </div>
      </div>
    </footer>
  );
}
