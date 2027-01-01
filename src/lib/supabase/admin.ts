import { createClient } from "@supabase/supabase-js";

import { SUPABASE_SERVICE_KEY, SUPABASE_URL, supabaseWritable } from "@/lib/env";

/** Service-role client. Bypasses RLS entirely, so it must never be imported
 *  into a Client Component or a file that ships to the browser. */
export function createAdminClient() {
  if (!supabaseWritable) {
    throw new Error(
      "Supabase is not configured for writes. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local",
    );
  }

  return createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
