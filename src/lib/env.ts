/** Supabase is optional at build time so the site renders before the client's
 *  project keys exist. Anything that writes data requires the service role and
 *  fails loudly instead of silently doing nothing. */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
export const supabaseWritable = Boolean(SUPABASE_URL && SUPABASE_SERVICE_KEY);

/** Shared secret for POST /api/revalidate. Empty means the route is disabled,
 *  which is the right default: an unauthenticated cache-busting endpoint is a
 *  free way for anyone to force the site to re-query Supabase on demand. */
export const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET ?? "";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
