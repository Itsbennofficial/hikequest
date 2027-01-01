import type { MetadataRoute } from "next";

import { getAdventures, getEvents, getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [adventures, events, posts] = await Promise.all([
    getAdventures(), getEvents(), getPosts(),
  ]);

  const url = (path: string) => new URL(path, SITE_URL).toString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/about"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/adventures"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/events"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/gallery"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/merchandise"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/contact"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/book"), changeFrequency: "monthly", priority: 0.9 },
  ];

  return [
    ...staticPages,
    ...adventures.map((a) => ({
      url: url(`/adventures/${a.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...events.map((e) => ({
      url: url(`/events/${e.slug}`),
      changeFrequency: "weekly" as const,
      priority: e.status === "upcoming" ? 0.8 : 0.4,
    })),
    ...posts.map((p) => ({
      url: url(`/blog/${p.slug}`),
      lastModified: p.publishedAt ? new Date(p.publishedAt) : undefined,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
