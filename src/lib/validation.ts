export type Validated<T> = { ok: true; value: T } | { ok: false; errors: string[] };

const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// Kenyan mobiles, written any of the ways people actually type them.
const PHONE = /^(?:\+?254|0)?[17]\d{8}$/;

export type BookingInput = {
  adventureSlug: string | null;
  eventSlug: string | null;
  fullName: string;
  email: string | null;
  phone: string;
  participants: number;
  preferredDate: string | null;
  notes: string | null;
};

export function validateBooking(body: unknown): Validated<BookingInput> {
  const errors: string[] = [];
  const b = (body ?? {}) as Record<string, unknown>;

  const fullName = clean(b.fullName);
  if (fullName.length < 2 || fullName.length > 120) {
    errors.push("Enter your full name.");
  }

  const phoneRaw = clean(b.phone).replace(/[\s-]/g, "");
  if (!PHONE.test(phoneRaw)) {
    errors.push("Enter a valid Kenyan phone number, for example 0712345678.");
  }

  const email = clean(b.email);
  if (email && !EMAIL.test(email)) errors.push("That email address does not look right.");

  const participants = Number(b.participants ?? 1);
  if (!Number.isInteger(participants) || participants < 1 || participants > 200) {
    errors.push("Number of people must be between 1 and 200.");
  }

  const preferredDate = clean(b.preferredDate);
  if (preferredDate && Number.isNaN(Date.parse(preferredDate))) {
    errors.push("That date is not valid.");
  }

  const notes = clean(b.notes);
  if (notes.length > 2000) errors.push("Please keep notes under 2000 characters.");

  if (errors.length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      adventureSlug: clean(b.adventureSlug) || null,
      eventSlug: clean(b.eventSlug) || null,
      fullName,
      email: email || null,
      phone: phoneRaw,
      participants,
      preferredDate: preferredDate || null,
      notes: notes || null,
    },
  };
}

export type InquiryInput = {
  name: string;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string;
};

export function validateInquiry(body: unknown): Validated<InquiryInput> {
  const errors: string[] = [];
  const b = (body ?? {}) as Record<string, unknown>;

  const name = clean(b.name);
  if (name.length < 2 || name.length > 120) errors.push("Enter your name.");

  const email = clean(b.email);
  const phone = clean(b.phone).replace(/[\s-]/g, "");
  if (email && !EMAIL.test(email)) errors.push("That email address does not look right.");
  if (phone && !PHONE.test(phone)) errors.push("That phone number does not look right.");
  if (!email && !phone) errors.push("Leave either an email address or a phone number so we can reply.");

  const message = clean(b.message);
  if (message.length < 5 || message.length > 4000) {
    errors.push("Tell us a little more in your message.");
  }

  if (errors.length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      name,
      email: email || null,
      phone: phone || null,
      subject: clean(b.subject) || null,
      message,
    },
  };
}

/** Bots fill in every field they find. A field hidden from humans that comes
 *  back populated is a bot, and we drop it without telling it why. */
export const trippedHoneypot = (body: unknown) =>
  Boolean(clean((body as Record<string, unknown> | null)?.website));
