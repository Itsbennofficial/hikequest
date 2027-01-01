import { createClient } from "@supabase/supabase-js";

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";

/** Anon client with **no cookie binding**, for public content only.
 *
 *  The cookie-bound client in `server.ts` reads `cookies()`, which forces every
 *  route that touches it to render dynamically — so each page view made a live
 *  round trip to Supabase in Frankfurt for an audience in Narok. Measured at
 *  0.75s to 2.8s.
 *
 *  Public content (adventures, events, gallery, merchandise, posts) is the same
 *  for everyone and is readable by the `anon` role under the existing RLS
 *  policies, so it needs no session. Dropping the cookies lets these reads sit
 *  inside `unstable_cache`, which cannot read cookies or headers.
 *
 *  Anything that depends on who is signed in — `auth.ts`, the admin dashboard —
 *  must keep using the cookie-bound client.
 */
export function createPublicClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
