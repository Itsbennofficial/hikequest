# HikeQuest Tours and Safaris

Website and admin dashboard for a youth-driven Kenyan adventure company.
Guided hikes, camping, cycling tours, wildlife safaris, team building and road
trips.

Built to the client's proposal: **Next.js 16 (App Router) + Tailwind 4 +
Supabase**, hosted on the client's own VPS rather than Vercel.

## Quick start

```bash
npm install
npm run dev
```

The site runs with **no configuration**. Every page falls back to
`src/content/fallback.json` when Supabase is not configured, so the whole thing
is browsable before any keys exist. See `docs/SETUP.md` to connect the database.

## Structure

```
src/app/(site)/      public pages — the eight in the proposal, plus /book and /credits
src/app/admin/       dashboard, gated by route group
src/app/api/         booking and enquiry capture
src/lib/content.ts   Supabase-or-fallback reads
src/content/         fallback.json — the single source of truth for content
supabase/            schema, RLS policies, generated seed
scripts/             image pipeline, seed generation, screenshot tooling
docs/                setup, and what the client still owes
```

## Design

The palette, layout and copy come from the client's design mockup, sampled pixel
by pixel rather than eyeballed:

| Token | Hex | Use |
| --- | --- | --- |
| `forest` | `#052808` | top bar, footer, stats |
| `green-700` | `#1d5317` | card buttons |
| `green-400` | `#589700` | primary CTA |
| `lime` | `#88bb38` | accents, stat numbers |
| `gold` | `#f4c827` | Book now |

Display face is Anton, closest free match to the mockup's heavy condensed
lettering. Both fonts are self-hosted by `next/font`, so the site makes no
external requests.

## Notes for whoever picks this up

- **All photography is placeholder.** See `docs/CLIENT-ASSETS.md`. The domain
  `hikequest.co.ke` is not registered yet, which blocks contact-form delivery.
- **Content edits go in `fallback.json`**, then `python3 scripts/generate_seed.py`.
  Editing `supabase/seed.sql` directly will be overwritten.
- **Testimonials are flagged `is_sample`** and render with a visible badge, so a
  demo cannot be mistaken for real customer reviews.
- **Middleware is called `proxy` in Next 16** — see `src/proxy.ts`.
- **`priority` on `<Image>` is deprecated in Next 16**; use `preload`.
- Whether an event is past is decided **on the client** against the viewer's
  clock, seeded from the stored status. Computing it during a static render
  freezes the answer at build time.
