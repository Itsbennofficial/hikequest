import altJson from "@/content/image-alt.json";
import clientAltJson from "@/content/image-alt-client.json";

/** Two files, because `fetch_images.py` rewrites image-alt.json wholesale from
 *  its own manifest and would delete the client's entries on its next run.
 *  Client photography wins on a slug collision. */
const alts: Record<string, string> = {
  ...(altJson as Record<string, string>),
  ...(clientAltJson as Record<string, string>),
};

export const ksh = (amount: number) =>
  new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(amount);

export const priceLabel = (amount: number) => `Ksh ${ksh(amount)}`;

/** The one place that decides how a price reads.
 *
 *  A flat number is not enough for what this client actually charges: cycling is
 *  a 300-500 band, hiking is "from 200, depends where", and two offerings have
 *  no price yet. Zero means "ask us" rather than free — nothing here is free, so
 *  the value is unambiguous.
 *
 *    (1000)            Ksh 1,000
 *    (300, 500)        Ksh 300 – 500
 *    (200, 0, true)    From Ksh 200
 *    (0)               Price on request
 */
export const formatPrice = (from: number, to = 0, hasNote = false): string => {
  if (!from) return "Price on request";
  if (to > from) return `Ksh ${ksh(from)} – ${ksh(to)}`;
  if (hasNote) return `From Ksh ${ksh(from)}`;
  return `Ksh ${ksh(from)}`;
};

/** True when there is a figure worth quoting back to a customer. */
export const hasPrice = (from: number) => from > 0;

/** Every photo lives in /public/images as <slug>-1600.webp and <slug>-800.webp. */
export const imageSrc = (slug: string, width: 800 | 1600 = 1600) =>
  `/images/${slug}-${width}.webp`;

export const imageAlt = (slug: string, fallbackText = "") =>
  alts[slug] ?? fallbackText;

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Nairobi",
  });

/** Pre-fills the WhatsApp composer so an enquiry arrives with context already
 *  in it, which is how most of this client's bookings will actually come in. */
export const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
