/** Skeleton building blocks.
 *
 *  Two rules everything here follows:
 *
 *  1. A skeleton mirrors the real element's box, not a generic grey rectangle.
 *     Matching aspect ratios and counts is what stops the layout jumping when
 *     the content lands, which is the whole point of showing one.
 *  2. The markup is hidden from assistive tech. A screen reader gaining forty
 *     empty divs is worse than gaining nothing, so the wrapper announces
 *     "Loading" once and the shapes are `aria-hidden`.
 */
import type { ReactNode } from "react";

/** One shimmering block. `className` carries the size. */
export function Bone({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`skeleton ${className}`} />;
}

/** A block on a dark panel, where the default light base would glare. */
export function BoneDark({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`skeleton skeleton-on-dark ${className}`} />;
}

/** Several text lines, the last one short so it reads as a paragraph. */
export function TextLines({
  lines = 3,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Bone key={i} className={`h-3 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

/** Wraps a whole loading view: one polite announcement, shapes hidden. */
export function LoadingRegion({
  label = "Loading",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
