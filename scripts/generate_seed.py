"""Generate supabase/seed.sql from src/content/fallback.json.

fallback.json is the single source of truth for site content: it is what the app
renders when Supabase is not configured, and it is what the database is seeded
with when it is. Generating one from the other stops the two drifting apart.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "src" / "content" / "fallback.json").read_text())
OUT = ROOT / "supabase" / "seed.sql"


def q(v) -> str:
    if v is None:
        return "null"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (int, float)):
        return str(v)
    return "'" + str(v).replace("'", "''") + "'"


def arr(items) -> str:
    if not items:
        return "'{}'"
    inner = ",".join('"' + str(i).replace('\\', '\\\\').replace('"', '\\"') + '"' for i in items)
    return "'{" + inner.replace("'", "''") + "}'"


def jsonb(v) -> str:
    return q(json.dumps(v, ensure_ascii=False)) + "::jsonb"


lines: list[str] = [
    "-- GENERATED FILE — do not edit by hand.",
    "-- Regenerate with: python3 scripts/generate_seed.py",
    "-- Source: src/content/fallback.json",
    "",
    "begin;",
    "",
]

site = DATA["site"]
lines += [
    "-- Site settings (single row).",
    "insert into public.site_settings (id, data) values (true, " + jsonb(site) + ")",
    "on conflict (id) do update set data = excluded.data, updated_at = now();",
    "",
]

lines.append("-- Hero carousel.")
lines.append("delete from public.hero_slides;")
for i, s in enumerate(DATA["heroSlides"], 1):
    lines.append(
        "insert into public.hero_slides (image, eyebrow, title, highlight, body, sort) values "
        f"({q(s['image'])}, {q(s['eyebrow'])}, {q(s['title'])}, {q(s['highlight'])}, {q(s['body'])}, {i});"
    )
lines.append("")

lines.append("-- Adventures.")
for a in DATA["adventures"]:
    lines.append(
        "insert into public.adventures (slug, title, icon, summary, description, price_ksh,"
        " price_to_ksh, price_note, duration, difficulty, group_size, location, image, includes,"
        " highlights, featured, sort, active) values ("
        f"{q(a['slug'])}, {q(a['title'])}, {q(a['icon'])}, {q(a['summary'])}, {q(a['description'])},"
        f" {a['priceKsh']}, {a.get('priceToKsh', 0)}, {q(a.get('priceNote', ''))},"
        f" {q(a['duration'])}, {q(a['difficulty'])}, {q(a['groupSize'])},"
        f" {q(a['location'])}, {q(a['image'])}, {arr(a['includes'])}, {jsonb(a['highlights'])},"
        f" {q(a['featured'])}, {a['sort']}, true)\n"
        "on conflict (slug) do update set title = excluded.title, icon = excluded.icon,"
        " summary = excluded.summary, description = excluded.description,"
        " price_ksh = excluded.price_ksh, price_to_ksh = excluded.price_to_ksh,"
        " price_note = excluded.price_note, duration = excluded.duration,"
        " difficulty = excluded.difficulty, group_size = excluded.group_size,"
        " location = excluded.location, image = excluded.image, includes = excluded.includes,"
        " highlights = excluded.highlights, featured = excluded.featured, sort = excluded.sort,"
        " active = excluded.active, updated_at = now();"
    )
lines.append("")

lines.append("-- Events. The March ride is seeded truthfully as a past event.")
for e in DATA["events"]:
    lines.append(
        "insert into public.events (slug, title, subtitle, description, starts_at, location_from,"
        " location_to, distance_km, fee_ksh, fee_label, image, poster, includes, pay_note, status,"
        " featured, active) values ("
        f"{q(e['slug'])}, {q(e['title'])}, {q(e['subtitle'])}, {q(e['description'])},"
        f" {q(e['startsAt'])}, {q(e['locationFrom'])}, {q(e['locationTo'])}, {e['distanceKm']},"
        f" {e['feeKsh']}, {q(e['feeLabel'])}, {q(e['image'])}, {q(e.get('poster', ''))},"
        f" {arr(e.get('includes', []))}, {q(e.get('payNote', ''))},"
        f" {q(e['status'])}, {q(e['featured'])}, {q(e.get('active', True))})\n"
        "on conflict (slug) do update set title = excluded.title, subtitle = excluded.subtitle,"
        " description = excluded.description, starts_at = excluded.starts_at,"
        " location_from = excluded.location_from, location_to = excluded.location_to,"
        " distance_km = excluded.distance_km, fee_ksh = excluded.fee_ksh,"
        " fee_label = excluded.fee_label, image = excluded.image, poster = excluded.poster,"
        " includes = excluded.includes, pay_note = excluded.pay_note, status = excluded.status,"
        " featured = excluded.featured, active = excluded.active, updated_at = now();"
    )
lines.append("")

lines.append("-- Gallery.")
lines.append(
    "delete from public.gallery_images where slug not in ("
    + ", ".join(q(g["slug"]) for g in DATA["gallery"])
    + ");"
)
for i, g in enumerate(DATA["gallery"], 1):
    lines.append(
        "insert into public.gallery_images (slug, title, category, sort) values "
        f"({q(g['slug'])}, {q(g['title'])}, {q(g['category'])}, {i})\n"
        "on conflict (slug) do update set title = excluded.title, category = excluded.category,"
        " sort = excluded.sort, active = true;"
    )
lines.append("")

lines.append("-- Merchandise. Images are the client's own mockups of the real garments.")
# A shrinking seed list would otherwise leave withdrawn products live forever.
lines.append(
    "delete from public.merchandise where slug not in ("
    + ", ".join(q(m["slug"]) for m in DATA["merchandise"])
    + ");"
)
for i, m in enumerate(DATA["merchandise"], 1):
    lines.append(
        "insert into public.merchandise (slug, name, description, price_ksh, image, image_back,"
        f" sizes, in_stock, sort, active) values ({q(m['slug'])}, {q(m['name'])},"
        f" {q(m['description'])}, {m['priceKsh']},"
        f" {q(m['image'])}, {q(m.get('imageBack', ''))}, {arr(m['sizes'])}, {q(m['inStock'])}, {i}, true)\n"
        "on conflict (slug) do update set name = excluded.name, price_ksh = excluded.price_ksh,"
        " description = excluded.description, image = excluded.image,"
        " image_back = excluded.image_back, sizes = excluded.sizes,"
        " in_stock = excluded.in_stock, sort = excluded.sort, active = excluded.active,"
        " updated_at = now();"
    )
lines.append("")

lines.append("-- Blog posts.")
for p in DATA["posts"]:
    lines.append(
        "insert into public.posts (slug, title, excerpt, body, image, author, category, published_at, status)"
        f" values ({q(p['slug'])}, {q(p['title'])}, {q(p['excerpt'])}, {q(p['body'])}, {q(p['image'])},"
        f" {q(p['author'])}, {q(p['category'])}, {q(p['publishedAt'])}, 'published')\n"
        "on conflict (slug) do update set title = excluded.title, excerpt = excluded.excerpt,"
        " body = excluded.body, updated_at = now();"
    )
lines.append("")

lines.append("-- Testimonials. Seeded rows are SAMPLE COPY, flagged so the UI badges them.")
lines.append("delete from public.testimonials where is_sample;")
for i, t in enumerate(DATA["testimonials"], 1):
    lines.append(
        "insert into public.testimonials (name, location, quote, rating, is_sample, approved, sort) values "
        f"({q(t['name'])}, {q(t['location'])}, {q(t['quote'])}, {t['rating']}, true, true, {i});"
    )
lines.append("")

lines.append("-- FAQs.")
lines.append("delete from public.faqs;")
for i, f in enumerate(DATA["faqs"], 1):
    lines.append(
        f"insert into public.faqs (question, answer, sort) values ({q(f['q'])}, {q(f['a'])}, {i});"
    )
lines += ["", "commit;", ""]

OUT.write_text("\n".join(lines))
print(f"wrote {OUT} ({len(lines)} lines)")
