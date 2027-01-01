"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/** Has this moment already passed, according to the viewer's own clock?
 *
 *  The clock is an external, mutable source, which is exactly what
 *  useSyncExternalStore is for. Reading Date.now() during render is impure, and
 *  correcting it from an effect causes a cascading re-render. The snapshot here
 *  is a boolean, so it stays referentially stable until it genuinely flips.
 *
 *  The server render uses the stored status, so a page is correct before any
 *  JavaScript runs. The clock only ever upgrades an event to past, which is the
 *  case a static build cannot know about. */
export function useIsPast(startsAt: string, initialPast = false): boolean {
  const target = useMemo(() => new Date(startsAt).getTime(), [startsAt]);

  const subscribe = useCallback((onChange: () => void) => {
    // Half a minute is plenty: nothing on the site turns on sub-minute accuracy.
    const id = setInterval(onChange, 30_000);
    return () => clearInterval(id);
  }, []);

  // `initialPast` comes from the stored status, so server-rendered HTML is
  // already correct for events the admin has marked past. The clock can only
  // move an event from upcoming to past, never back.
  const getSnapshot = useCallback(
    () => initialPast || Date.now() >= target,
    [initialPast, target],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => initialPast);
}
