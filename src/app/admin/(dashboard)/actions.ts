"use server";

import { revalidatePath, revalidateTag } from "next/cache";

import { TAGS } from "@/lib/content";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/auth";

const BOOKING_STATUSES = ["new", "confirmed", "cancelled", "completed"];
const INQUIRY_STATUSES = ["new", "read", "replied"];

export async function setBookingStatus(id: string, status: string) {
  await requireAdmin();
  if (!BOOKING_STATUSES.includes(status)) throw new Error("Unknown booking status");

  const { error } = await createAdminClient()
    .from("bookings").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function setInquiryStatus(id: string, status: string) {
  await requireAdmin();
  if (!INQUIRY_STATUSES.includes(status)) throw new Error("Unknown enquiry status");

  const { error } = await createAdminClient()
    .from("inquiries").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
}

export async function updateAdventure(slug: string, formData: FormData) {
  await requireAdmin();

  const price = Number(formData.get("price_ksh"));
  if (!Number.isFinite(price) || price < 0) throw new Error("Price must be a positive number");

  const patch = {
    title: String(formData.get("title") ?? "").trim(),
    summary: String(formData.get("summary") ?? "").trim(),
    price_ksh: Math.round(price),
    duration: String(formData.get("duration") ?? "").trim(),
    difficulty: String(formData.get("difficulty") ?? "").trim(),
    group_size: String(formData.get("group_size") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
    active: formData.get("active") === "on",
  };

  if (!patch.title) throw new Error("Title is required");

  const { error } = await createAdminClient()
    .from("adventures").update(patch).eq("slug", slug);
  if (error) throw new Error(error.message);

  // The public pages read this too, so bust their caches as well.
  revalidateTag(TAGS.adventures, "max");
  revalidatePath("/admin/adventures");
  revalidatePath("/adventures");
  revalidatePath(`/adventures/${slug}`);
  revalidatePath("/");
}

export async function updateEvent(slug: string, formData: FormData) {
  await requireAdmin();

  const patch = {
    title: String(formData.get("title") ?? "").trim(),
    subtitle: String(formData.get("subtitle") ?? "").trim(),
    starts_at: String(formData.get("starts_at") ?? ""),
    location_from: String(formData.get("location_from") ?? "").trim(),
    location_to: String(formData.get("location_to") ?? "").trim(),
    distance_km: Number(formData.get("distance_km")) || null,
    fee_ksh: Number(formData.get("fee_ksh")) || 0,
    status: String(formData.get("status") ?? "upcoming"),
    featured: formData.get("featured") === "on",
    active: formData.get("active") === "on",
  };

  if (!patch.title) throw new Error("Title is required");
  if (Number.isNaN(Date.parse(patch.starts_at))) throw new Error("Start date is not valid");

  const { error } = await createAdminClient().from("events").update(patch).eq("slug", slug);
  if (error) throw new Error(error.message);

  revalidateTag(TAGS.events, "max");
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath(`/events/${slug}`);
  revalidatePath("/");
}

export async function updateSettings(formData: FormData) {
  await requireAdmin();
  const db = createAdminClient();

  const { data: current } = await db
    .from("site_settings").select("data").eq("id", true).maybeSingle();

  const existing = (current?.data ?? {}) as Record<string, unknown>;

  const stats = [0, 1, 2, 3].map((i) => ({
    value: String(formData.get(`stat_value_${i}`) ?? "").trim(),
    label: String(formData.get(`stat_label_${i}`) ?? "").trim(),
  })).filter((s) => s.value && s.label);

  const next = {
    ...existing,
    phone: String(formData.get("phone") ?? "").trim(),
    phoneE164: String(formData.get("phoneE164") ?? "").trim(),
    whatsapp: String(formData.get("whatsapp") ?? "").trim().replace(/\D/g, ""),
    email: String(formData.get("email") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
    hours: String(formData.get("hours") ?? "").trim(),
    about: String(formData.get("about") ?? "").trim(),
    mission: String(formData.get("mission") ?? "").trim(),
    vision: String(formData.get("vision") ?? "").trim(),
    socials: {
      facebook: String(formData.get("facebook") ?? "").trim(),
      instagram: String(formData.get("instagram") ?? "").trim(),
      tiktok: String(formData.get("tiktok") ?? "").trim(),
    },
    stats: stats.length ? stats : existing.stats,
  };

  const { error } = await db
    .from("site_settings").upsert({ id: true, data: next, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);

  revalidateTag(TAGS.site, "max");
  revalidatePath("/", "layout");
}
