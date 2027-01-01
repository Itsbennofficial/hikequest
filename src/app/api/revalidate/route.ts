import { revalidatePath, revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

import { TAGS } from "@/lib/content";
import { REVALIDATE_SECRET } from "@/lib/env";

/** Force the site to pick up database changes without a redeploy.
 *
 *  Public pages are prerendered and cached for an hour, so a `seed.sql` push
 *  alone does not change what visitors see. A deploy fixes that because the
 *  build bakes in fresh data, but a deploy over this link takes 10-25 minutes.
 *  This does the same job in a second.
 *
 *  Both halves are needed and that was measured, not assumed: `revalidateTag`
 *  drops the cached query, `revalidatePath` drops the rendered page. Either one
 *  on its own leaves stale content on screen.
 *
 *      curl -X POST https://hikequest.crashlift.com/api/revalidate \
 *           -H "x-revalidate-secret: $REVALIDATE_SECRET"
 */

/** Constant-time compare, so the response time cannot be used to guess the
 *  secret a character at a time. */
function secretMatches(given: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(REVALIDATE_SECRET);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  // No secret configured means the endpoint does not exist, rather than
  // silently accepting everyone.
  if (!REVALIDATE_SECRET) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  if (!secretMatches(req.headers.get("x-revalidate-secret") ?? "")) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  for (const tag of Object.values(TAGS)) revalidateTag(tag, "max");
  revalidatePath("/", "layout");

  return Response.json({ revalidated: Object.values(TAGS).length, at: Date.now() });
}
