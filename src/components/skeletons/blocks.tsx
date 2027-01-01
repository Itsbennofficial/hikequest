/** Composed skeletons, each mirroring a real component's box.
 *
 *  Where a shape is copied from a live component the source is named, because
 *  the two have to be changed together — a skeleton that no longer matches its
 *  component causes exactly the layout shift it was added to prevent.
 */
import { Bone, BoneDark, TextLines } from "@/components/skeletons/primitives";

/** Mirrors `PageHero`: full-bleed dark band, breadcrumb, title, intro. */
export function PageHeroSkeleton({ intro = true }: { intro?: boolean }) {
  return (
    <section aria-hidden className="relative isolate overflow-hidden bg-forest">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="mb-4 flex gap-2">
          <BoneDark className="h-3 w-12" />
          <BoneDark className="h-3 w-16" />
        </div>
        <BoneDark className="h-10 w-[min(24rem,80%)] sm:h-14" />
        {intro && (
          <div className="mt-5 max-w-2xl space-y-2.5">
            <BoneDark className="h-4 w-full" />
            <BoneDark className="h-4 w-4/5" />
          </div>
        )}
      </div>
    </section>
  );
}

/** Mirrors `AdventureCard`: 4:3 image, title, summary, price, two buttons. */
export function AdventureCardSkeleton() {
  return (
    <article aria-hidden className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <Bone className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <Bone className="h-5 w-1/2" />
        <TextLines lines={2} className="mt-3" />
        <Bone className="mt-4 h-4 w-28" />
        <div className="mt-4 flex gap-2">
          <Bone className="h-11 flex-1" />
          <Bone className="h-11 w-24" />
        </div>
      </div>
    </article>
  );
}

/** Mirrors the event card in `(site)/events/page.tsx`: 16:9 image then a
 *  two-column detail list and a pair of actions. */
export function EventCardSkeleton() {
  return (
    <article aria-hidden className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <Bone className="aspect-[16/9] w-full rounded-none" />
      <div className="p-5">
        <Bone className="h-4 w-52" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <Bone className="h-2.5 w-16" />
              <Bone className="mt-1.5 h-3.5 w-32" />
            </div>
          ))}
        </div>
        <div className="mt-5 flex gap-2">
          <Bone className="h-11 flex-1" />
          <Bone className="h-11 flex-1" />
        </div>
      </div>
    </article>
  );
}

/** Mirrors the merchandise card: square garment, name, blurb, sizes, price. */
export function MerchCardSkeleton() {
  return (
    <article aria-hidden className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <Bone className="aspect-square w-full rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <Bone className="h-5 w-2/3" />
        <TextLines lines={3} className="mt-3" />
        <Bone className="mt-3 h-3 w-40" />
        <Bone className="mt-3 h-5 w-24" />
        <Bone className="mt-4 h-11 w-full" />
      </div>
    </article>
  );
}

/** Mirrors a gallery tile in `GalleryGrid`: 4:3, caption bar at the foot. */
export function GalleryTileSkeleton() {
  return (
    <div aria-hidden className="relative aspect-[4/3] overflow-hidden rounded-xl">
      <Bone className="h-full w-full rounded-none" />
    </div>
  );
}

/** Mirrors a blog card: 16:10 image, meta line, headline, excerpt. */
export function PostCardSkeleton() {
  return (
    <article aria-hidden className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <Bone className="aspect-[16/10] w-full rounded-none" />
      <div className="p-5">
        <Bone className="h-2.5 w-36" />
        <Bone className="mt-3 h-5 w-5/6" />
        <TextLines lines={2} className="mt-3" />
      </div>
    </article>
  );
}

/** The filter pills that head the adventures and gallery grids. */
export function FilterPillsSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div aria-hidden className="flex flex-wrap gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <Bone key={i} className="h-11 w-24" />
      ))}
    </div>
  );
}

/** A centred section heading with its rules either side. */
export function SectionHeadingSkeleton() {
  return (
    <div aria-hidden className="flex flex-col items-center">
      <Bone className="h-8 w-64" />
      <Bone className="mt-4 h-3.5 w-[min(38rem,90%)]" />
    </div>
  );
}

/** Repeats a card into the same grid its real counterpart uses. */
export function CardGrid({
  count,
  className,
  Card,
}: {
  count: number;
  className: string;
  Card: () => React.ReactElement;
}) {
  return (
    <div aria-hidden className={className}>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} />
      ))}
    </div>
  );
}

/** A stack of labelled fields inside a card. Used by the in-page Suspense
 *  boundaries on the booking and admin-login forms, both of which read
 *  searchParams and so suspend on their own. */
export function FormSkeleton({
  fields = 5,
  textarea = false,
  className = "rounded-xl border border-line bg-white p-6 shadow-card sm:p-8",
}: {
  fields?: number;
  textarea?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden className={className}>
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className={i ? "mt-5" : ""}>
          <Bone className="h-2.5 w-28" />
          <Bone className="mt-1.5 h-11 w-full" />
        </div>
      ))}
      {textarea && <Bone className="mt-5 h-24 w-full" />}
      <Bone className="mt-6 h-12 w-full" />
    </div>
  );
}
