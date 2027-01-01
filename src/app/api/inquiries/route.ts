import { NextResponse } from "next/server";

import { supabaseWritable } from "@/lib/env";
import { MemoryRateLimiter, clientIp } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { trippedHoneypot, validateInquiry } from "@/lib/validation";

const limiter = new MemoryRateLimiter(10 * 60 * 1000, 8);

export async function POST(request: Request) {
  const { allowed, retryAfterMs } = limiter.check(`inquiry:${clientIp(request)}`);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many messages. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(Math.ceil(retryAfterMs / 1000)) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  if (trippedHoneypot(body)) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const result = validateInquiry(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(" "), errors: result.errors }, { status: 422 });
  }

  if (!supabaseWritable) {
    console.warn("[inquiries] Supabase not configured — message not persisted", result.value);
    return NextResponse.json(
      {
        ok: false,
        error:
          "The contact form is not connected yet. Please WhatsApp or call us on 0710 262 627.",
      },
      { status: 503 },
    );
  }

  const { value } = result;
  const { error } = await createAdminClient().from("inquiries").insert({
    name: value.name,
    email: value.email,
    phone: value.phone,
    subject: value.subject,
    message: value.message,
    status: "new",
  });

  if (error) {
    console.error("[inquiries] insert failed", error);
    return NextResponse.json(
      { error: "We could not send that message. Please call us on 0710 262 627." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
