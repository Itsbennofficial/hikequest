import "server-only";

import { unstable_cache } from "next/cache";
import { cache } from "react";

import fallbackJson from "@/content/fallback.json";
import { supabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import type {
  Adventure,
  EventItem,
  Faq,
  GalleryItem,
  Merch,
  Post,
  Site,
  SiteContent,
  Testimonial,
  HeroSlide,
} from "@/lib/types";

const fallback = fallbackJson as unknown as SiteContent;

/** Every getter follows the same shape: try Supabase, and if it is not
 *  configured or the query fails, serve the bundled content instead. That keeps
 *  the site fully renderable before the client's project exists, and means a
 *  database blip degrades to stale content rather than a 500. */
async function fromSupabase<T>(
  query: (db: ReturnType<typeof createPublicClient>) => Promise<{ data: T | null; error: unknown }>,
  fallbackValue: T,
): Promise<T> {
  if (!supabaseConfigured) return fallbackValue;

  try {
    const db = createPublicClient();
    const { data, error } = await query(db);
    if (error || !data || (Array.isArray(data) && data.length === 0)) {
      return fallbackValue;
    }
    return data;
  } catch {
    return fallbackValue;
  }
}

/* ------------------------------------------------------------------ mappers */

type Row = Record<string, unknown>;

const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);
const num = (v: unknown, d = 0) => (typeof v === "number" ? v : d);
const bool = (v: unknown, d = false) => (typeof v === "boolean" ? v : d);

const toAdventure = (r: Row): Adventure => ({
  slug: str(r.slug),
  title: str(r.title),
  icon: str(r.icon),
  summary: str(r.summary),
  priceKsh: num(r.price_ksh),
  priceToKsh: num(r.price_to_ksh),
  priceNote: str(r.price_note),
  duration: str(r.duration),
  difficulty: str(r.difficulty),
  groupSize: str(r.group_size),
  location: str(r.location),
  image: str(r.image),
  featured: bool(r.featured),
  sort: num(r.sort),
  description: str(r.description),
  includes: Array.isArray(r.includes) ? (r.includes as string[]) : [],
  highlights: Array.isArray(r.highlights) ? (r.highlights as Adventure["highlights"]) : [],
});

const toEvent = (r: Row): EventItem => ({
  slug: str(r.slug),
  title: str(r.title),
  subtitle: str(r.subtitle),
  startsAt: str(r.starts_at),
  locationFrom: str(r.location_from),
  locationTo: str(r.location_to),
  distanceKm: num(r.distance_km),
  feeKsh: num(r.fee_ksh),
  feeLabel: str(r.fee_label, "Per person"),
  image: str(r.image),
  poster: str(r.poster),
  includes: Array.isArray(r.includes) ? (r.includes as string[]) : [],
  payNote: str(r.pay_note),
  status: (str(r.status, "upcoming") as EventItem["status"]),
  featured: bool(r.featured),
  description: str(r.description),
});

const toPost = (r: Row): Post => ({
  slug: str(r.slug),
  title: str(r.title),
  excerpt: str(r.excerpt),
  image: str(r.image),
  author: str(r.author, "HikeQuest Team"),
  publishedAt: str(r.published_at),
  category: str(r.category),
  body: str(r.body),
});

/* ------------------------------------------------------------------ getters */

async function getSiteUncached(): Promise<Site> {
  const row = await fromSupabase<Row | null>(
    async (db) => await db.from("site_settings").select("data").eq("id", true).maybeSingle(),
    null,
  );
  const data = row?.data;
  return data && typeof data === "object" ? (data as Site) : fallback.site;
}

async function getHeroSlidesUncached(): Promise<HeroSlide[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db.from("hero_slides").select("*").eq("active", true).order("sort"),
    [],
  );
  if (!rows.length) return fallback.heroSlides;
  return rows.map((r) => ({
    image: str(r.image),
    eyebrow: str(r.eyebrow),
    title: str(r.title),
    highlight: str(r.highlight),
    body: str(r.body),
  }));
}

async function getAdventuresUncached(): Promise<Adventure[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db.from("adventures").select("*").eq("active", true).order("sort"),
    [],
  );
  return rows.length ? rows.map(toAdventure) : fallback.adventures;
}

export async function getAdventure(slug: string): Promise<Adventure | undefined> {
  const all = await getAdventures();
  return all.find((a) => a.slug === slug);
}

async function getEventsUncached(): Promise<EventItem[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db.from("events").select("*").eq("active", true).order("starts_at", { ascending: false }),
    [],
  );
  return rows.length ? rows.map(toEvent) : fallback.events;
}

export async function getEvent(slug: string): Promise<EventItem | undefined> {
  return (await getEvents()).find((e) => e.slug === slug);
}

/** Upcoming means "starts in the future", computed at request time rather than
 *  trusting the stored status, so a date that passes cannot leave a stale
 *  countdown ticking on the home page. */
export async function getUpcomingEvents(): Promise<EventItem[]> {
  const now = Date.now();
  return (await getEvents())
    .filter((e) => e.status !== "cancelled" && new Date(e.startsAt).getTime() > now)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export async function getPastEvents(): Promise<EventItem[]> {
  const now = Date.now();
  return (await getEvents())
    .filter((e) => new Date(e.startsAt).getTime() <= now)
    .sort((a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime());
}

async function getGalleryUncached(): Promise<GalleryItem[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db.from("gallery_images").select("*").eq("active", true).order("sort"),
    [],
  );
  return rows.length
    ? rows.map((r) => ({ slug: str(r.slug), title: str(r.title), category: str(r.category) }))
    : fallback.gallery;
}

async function getMerchandiseUncached(): Promise<Merch[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db.from("merchandise").select("*").eq("active", true).order("sort"),
    [],
  );
  return rows.length
    ? rows.map((r) => ({
        slug: str(r.slug),
        name: str(r.name),
        priceKsh: num(r.price_ksh),
        image: str(r.image),
        imageBack: str(r.image_back),
        sizes: Array.isArray(r.sizes) ? (r.sizes as string[]) : [],
        inStock: bool(r.in_stock, true),
        description: str(r.description),
      }))
    : fallback.merchandise;
}

async function getPostsUncached(): Promise<Post[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db
        .from("posts")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false }),
    [],
  );
  return rows.length ? rows.map(toPost) : fallback.posts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}

async function getTestimonialsUncached(): Promise<Testimonial[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) =>
      await db.from("testimonials").select("*").eq("approved", true).order("sort"),
    [],
  );
  return rows.length
    ? rows.map((r) => ({
        name: str(r.name),
        location: str(r.location),
        quote: str(r.quote),
        rating: num(r.rating, 5),
        isSample: bool(r.is_sample),
      }))
    : fallback.testimonials;
}

async function getFaqsUncached(): Promise<Faq[]> {
  const rows = await fromSupabase<Row[]>(
    async (db) => await db.from("faqs").select("*").eq("active", true).order("sort"),
    [],
  );
  return rows.length
    ? rows.map((r) => ({ q: str(r.question), a: str(r.answer) }))
    : fallback.faqs;
}

/* ------------------------------------------------------------ caching layer */

/* Two layers, doing different jobs.
 *
 *   unstable_cache  persists a query result across requests, so a page view
 *                   does not have to reach Frankfurt at all. Tagged per entity
 *                   so an admin edit can drop exactly what it changed.
 *   react cache     dedupes within a single request, so the layout and the page
 *                   asking for the same thing is one call, not two.
 *
 * Content changes rarely and only through the admin, which revalidates by tag,
 * so the window is generous. It is a floor, not a delay: an admin edit is
 * visible immediately because the action busts the tag.
 */
const TTL = 3600;

export const TAGS = {
  site: "content:site",
  hero: "content:hero",
  adventures: "content:adventures",
  events: "content:events",
  gallery: "content:gallery",
  merchandise: "content:merchandise",
  posts: "content:posts",
  testimonials: "content:testimonials",
  faqs: "content:faqs",
} as const;

/** Every public getter is cached across requests, then deduped within one. */
const persist = <T>(fn: () => Promise<T>, key: string, tag: string) =>
  cache(unstable_cache(fn, [key], { tags: [tag], revalidate: TTL }));

export const getSite = persist(getSiteUncached, "site", TAGS.site);
export const getHeroSlides = persist(getHeroSlidesUncached, "hero", TAGS.hero);
export const getAdventures = persist(getAdventuresUncached, "adventures", TAGS.adventures);
export const getEvents = persist(getEventsUncached, "events", TAGS.events);
export const getGallery = persist(getGalleryUncached, "gallery", TAGS.gallery);
export const getMerchandise = persist(getMerchandiseUncached, "merchandise", TAGS.merchandise);
export const getPosts = persist(getPostsUncached, "posts", TAGS.posts);
export const getTestimonials = persist(getTestimonialsUncached, "testimonials", TAGS.testimonials);
export const getFaqs = persist(getFaqsUncached, "faqs", TAGS.faqs);
