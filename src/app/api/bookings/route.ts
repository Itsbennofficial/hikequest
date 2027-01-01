import { NextResponse } from "next/server";

import { supabaseWritable } from "@/lib/env";
import { MemoryRateLimiter, clientIp } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { trippedHoneypot, validateBooking } from "@/lib/validation";

const limiter = new MemoryRateLimiter(10 * 60 * 1000, 6);

export async function POST(request: Request) {
  const { allowed, retryAfterMs } = limiter.check(`booking:${clientIp(request)}`);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many booking attempts. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(Math.ceil(retryAfterMs / 1000)) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Answer a bot exactly as we answer a person, so it learns nothing.
  if (trippedHoneypot(body)) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const result = validateBooking(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(" "), errors: result.errors }, { status: 422 });
  }

  if (!supabaseWritable) {
    // Local preview before the client's keys exist. Say so plainly rather than
    // pretending the booking was stored.
    console.warn("[bookings] Supabase not configured — booking not persisted", result.value);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Online booking is not connected yet. Please call or WhatsApp us on 0710 262 627 and we will hold your place.",
      },
      { status: 503 },
    );
  }

  const { value } = result;
  const { error } = await createAdminClient().from("bookings").insert({
    adventure_slug: value.adventureSlug,
    event_slug: value.eventSlug,
    full_name: value.fullName,
    email: value.email,
    phone: value.phone,
    participants: value.participants,
    preferred_date: value.preferredDate,
    notes: value.notes,
    status: "new",
    source: "website",
  });

  if (error) {
    console.error("[bookings] insert failed", error);
    return NextResponse.json(
      { error: "We could not save that booking. Please call us on 0710 262 627." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
