import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

export type BookingRow = {
  id: string;
  adventure_slug: string | null;
  event_slug: string | null;
  full_name: string;
  email: string | null;
  phone: string;
  participants: number;
  preferred_date: string | null;
  notes: string | null;
  status: string;
  created_at: string;
};

export type InquiryRow = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
};

/** Admin reads go through the service role rather than the anon client. RLS
 *  would allow an admin through anyway, but this keeps the dashboard working
 *  even if a policy is later tightened, and makes the intent explicit. */
export async function listBookings(status?: string): Promise<BookingRow[]> {
  let query = createAdminClient()
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (status && status !== "all") query = query.eq("status", status);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as BookingRow[];
}

export async function listInquiries(status?: string): Promise<InquiryRow[]> {
  let query = createAdminClient()
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (status && status !== "all") query = query.eq("status", status);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as InquiryRow[];
}

export async function dashboardCounts() {
  const db = createAdminClient();
  const count = async (table: string, column?: string, value?: string) => {
    let q = db.from(table).select("*", { count: "exact", head: true });
    if (column && value) q = q.eq(column, value);
    const { count: n } = await q;
    return n ?? 0;
  };

  const [newBookings, totalBookings, newInquiries, adventures, events] = await Promise.all([
    count("bookings", "status", "new"),
    count("bookings"),
    count("inquiries", "status", "new"),
    count("adventures", "active", "true"),
    count("events", "status", "upcoming"),
  ]);

  return { newBookings, totalBookings, newInquiries, adventures, events };
}
