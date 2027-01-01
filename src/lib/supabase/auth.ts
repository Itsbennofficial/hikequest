import "server-only";

import { redirect } from "next/navigation";

import { supabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type AdminUser = { id: string; email: string };

/** Second gate, behind the proxy. The proxy only proves somebody is signed in;
 *  this proves they are in the admins table. Every admin page calls it. */
export async function requireAdmin(): Promise<AdminUser> {
  if (!supabaseConfigured) redirect("/admin/setup");

  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data, error } = await db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();

  if (error || !data) {
    // Signed in with a valid Supabase account that is not an admin. Sign them
    // out so they do not sit in a half-authorised state.
    await db.auth.signOut();
    redirect("/admin/login?error=not-admin");
  }

  return { id: user.id, email: user.email ?? "" };
}
