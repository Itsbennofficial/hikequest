"use client";

import { useIsPast } from "@/lib/use-is-past";

/** Decides at view time whether an event has already happened.
 *
 *  Event pages are statically generated, so computing this on the server bakes
 *  the answer in at build time and an event stays "Upcoming" forever once its
 *  date passes. Both branches are rendered on the server and passed in as
 *  props; this component only chooses between them. */
export function PastOrUpcoming({
  startsAt,
  initialPast = false,
  past,
  upcoming,
}: {
  startsAt: string;
  initialPast?: boolean;
  past: React.ReactNode;
  upcoming: React.ReactNode;
}) {
  return <>{useIsPast(startsAt, initialPast) ? past : upcoming}</>;
}
