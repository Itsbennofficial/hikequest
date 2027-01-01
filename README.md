# HikeQuest Tours and Safaris

Website and admin dashboard for a Kenyan adventure company offering hikes, camping, cycling tours and safaris.

![HikeQuest](public/og-image.jpg)

## What it does

- **Public site:** trips, events, gallery, booking and enquiries
- **Admin dashboard:** manage content, bookings and enquiries
- **Works without a database:** every page falls back to `src/content/fallback.json`, so it can be browsed before any keys exist

## How it is built

**Next.js 16** (App Router), **React**, **Tailwind CSS 4** and **Supabase** with row-level security.

| Path | Contents |
|---|---|
| `src/app/(site)/` | Public pages |
| `src/app/admin/` | Dashboard |
| `src/app/api/` | Booking and enquiry capture |
| `src/lib/content.ts` | Reads from Supabase or the fallback |
| `supabase/` | Schema, security policies and generated seed |
| `scripts/` | Image pipeline and seed generation |

## Running it

```bash
npm install
npm run dev                   # http://localhost:3000
```

To connect a database, copy `.env.local.example` to `.env.local` and fill it in.

## Good to know

- Edit content in `fallback.json`, then run `python3 scripts/generate_seed.py`. Direct edits to `supabase/seed.sql` are overwritten.
- Photography is placeholder, credited on the `/credits` page.
- Sample testimonials are flagged `is_sample` and show a visible badge.

## Rights

Shared as a portfolio piece. The code and brand are not licensed for reuse.
