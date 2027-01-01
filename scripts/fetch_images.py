"""Download placeholder photography for the HikeQuest site from Wikimedia Commons.

Commons is used rather than a stock site because every file carries an explicit
licence and a verifiable subject, so we can prove the photo really is the Kenyan
place it claims to be. Every image here is a PLACEHOLDER: see docs/CLIENT-ASSETS.md.

Each entry is pinned to an exact Commons file title so runs are reproducible.
"""
from __future__ import annotations

import io
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
UA = "HikeQuestSiteBuild/1.0 (owner@example.com)"
API = "https://commons.wikimedia.org/w/api.php"

WIDTHS = (1600, 800)

# slug -> (Commons file title, alt text)
MANIFEST: dict[str, tuple[str, str]] = {
    # Hero carousel
    "hero-rift-valley": (
        "View northeast into Great Rift Valley from Subukia lookout, Kenya.jpg",
        "The Great Rift Valley seen from the Subukia lookout, green farmland running to the escarpment",
    ),
    "hero-amboseli": (
        "Amboseli National Park Kenya 02.jpg",
        "Elephants crossing the Amboseli plain beneath Mount Kilimanjaro",
    ),
    "hero-mount-kenya": (
        "Mount Kenya Peaks.jpg",
        "The jagged peaks of Mount Kenya rising above the clouds",
    ),
    # Adventure categories
    "adventure-hiking": (
        "Ansicht im Mount Kenya Nationalpark 1.jpg",
        "A footpath winding through giant groundsel towards the peaks of Mount Kenya",
    ),
    "adventure-camping": (
        "Ol Moran tented camp (7512970152).jpg",
        "Safari tents pitched at a Kenyan bush camp",
    ),
    "adventure-cycling": (
        "Hell's gate National park view 2022.jpg",
        "The open cycling trails and rock towers of Hell's Gate National Park",
    ),
    "adventure-safaris": (
        "Safari vehicle parked under acacia tree on savanna, Maasai Mara, Kenya.jpg",
        "A safari vehicle parked beneath an acacia tree on the Mara savanna",
    ),
    "adventure-dinner-nights": (
        "Table setting, Carnivore, 2025 (01).jpg",
        "A table laid for dinner at a Kenyan restaurant, woven mat and folded napkin",
    ),
    "adventure-team-building": (
        "Walking down Chyulu Hills (20512089804).jpg",
        "A group walking down a grassy ridge in the Chyulu Hills",
    ),
    "adventure-road-trips": (
        "Mount Longonot Highway View.jpg",
        "Mount Longonot seen from the highway crossing the Rift Valley floor",
    ),
    # Gallery
    "gallery-longonot-crater": (
        "Longonot volcano crater.jpg",
        "The forested crater floor of Mount Longonot seen from the rim",
    ),
    "gallery-ngong-hills": (
        "Clouds ngong hills.jpg",
        "Cloud rolling over the green ridgeline of the Ngong Hills",
    ),
    "gallery-longonot-ridge": (
        "Mount Longonot in Kenya 11.jpg",
        "The narrow crater rim path on Mount Longonot dropping away on both sides",
    ),
    "gallery-hells-gate": (
        "Cliff on the Hells Gate Game Park.jpg",
        "Red cliffs rising above the plain in Hell's Gate National Park",
    ),
    "gallery-lake-nakuru": (
        "Large number of flamingos at Lake Nakuru.jpg",
        "Flamingos gathered in their thousands on Lake Nakuru",
    ),
    "gallery-amboseli": (
        "Amboseli National Park and Mt. Kilimanjaro.jpg",
        "Amboseli National Park with Mount Kilimanjaro behind it",
    ),
    "gallery-batian-peak": (
        "Batian peak Mt Kenya.jpg",
        "Batian, the highest peak on Mount Kenya",
    ),
    "gallery-aberdare-falls": (
        "Gura Giant Falls view from the top of Karuru Falls.jpg",
        "Gura Falls dropping into the valley in the Aberdare Range",
    ),
    "gallery-karura-waterfall": (
        "Waterfall at Karura Forest, Nairobi, Kenya.jpg",
        "The waterfall in Karura Forest on the edge of Nairobi",
    ),
    "gallery-chyulu-sunset": (
        "Sunset @ Chyulu Hills (20612232333).jpg",
        "Sunset over the rolling Chyulu Hills",
    ),
    "gallery-mara-lion": (
        "Lioness and safari vehicle in Maasai Mara National Reserve, Kenya.jpg",
        "A lioness resting near a safari vehicle in the Maasai Mara",
    ),
    "gallery-mara-zebra": (
        "Zebras and wildebeest Maasai Mara.jpg",
        "Zebra and wildebeest grazing together on the Mara plains",
    ),
    # About + blog
    "about-team": (
        "Scaling Mt. Kenya.jpg",
        "Hikers working their way up a rocky section of Mount Kenya",
    ),
    "blog-longonot": (
        "Remote view of Mount Longonot.jpg",
        "Mount Longonot rising from the valley floor, seen from a distance",
    ),
    "blog-hells-gate": (
        "Trail signs at Hell's Gate National Park, Kenya.jpg",
        "Trail signposts marking the routes through Hell's Gate",
    ),
    "blog-aberdares": (
        "Sunny Aberdares.jpg",
        "Sunlight across the moorland of the Aberdare Range",
    ),
}


def api_get(params: dict) -> dict:
    url = f"{API}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read())


def strip_html(value: str) -> str:
    text = re.sub(r"<[^>]+>", "", value or "")
    return re.sub(r"\s+", " ", text).strip()


def fetch_metadata(titles: list[str]) -> dict[str, dict]:
    out: dict[str, dict] = {}
    for i in range(0, len(titles), 20):
        chunk = titles[i : i + 20]
        data = api_get(
            {
                "action": "query",
                "titles": "|".join(f"File:{t}" for t in chunk),
                "prop": "imageinfo",
                "iiprop": "url|size|extmetadata",
                "format": "json",
            }
        )
        for page in data.get("query", {}).get("pages", {}).values():
            if "imageinfo" not in page:
                print(f"  !! no imageinfo for {page.get('title')}", file=sys.stderr)
                continue
            info = page["imageinfo"][0]
            meta = info.get("extmetadata", {})
            out[page["title"][len("File:") :]] = {
                "url": info["url"],
                "descriptionurl": info["descriptionurl"],
                "width": info["width"],
                "height": info["height"],
                "artist": strip_html(meta.get("Artist", {}).get("value", "")) or "Unknown",
                "licence": strip_html(meta.get("LicenseShortName", {}).get("value", "")) or "see source",
            }
    return out


def download(title: str, width: int) -> bytes:
    url = (
        "https://commons.wikimedia.org/wiki/Special:FilePath/"
        + urllib.parse.quote(title.replace(" ", "_"))
        + f"?width={width}"
    )
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    meta = fetch_metadata([t for t, _ in MANIFEST.values()])
    credits: list[str] = []
    missing: list[str] = []

    for slug, (title, alt) in MANIFEST.items():
        if title not in meta:
            missing.append(slug)
            continue
        for w in WIDTHS:
            raw = download(title, w)
            img = Image.open(io.BytesIO(raw)).convert("RGB")
            dest = OUT / f"{slug}-{w}.webp"
            img.save(dest, "WEBP", quality=82, method=6)
            print(f"  {dest.name:38} {img.width}x{img.height} {dest.stat().st_size//1024:>5} KB")
        m = meta[title]
        credits.append(
            f"| `{slug}` | [{title}]({m['descriptionurl']}) | {m['artist']} | {m['licence']} |"
        )

    header = [
        "# Image credits",
        "",
        "Every photograph on this site is currently a **placeholder** sourced from",
        "Wikimedia Commons. They show the real Kenyan locations named in the alt text,",
        "but they are not HikeQuest's own photographs and must be replaced before launch.",
        "See `docs/CLIENT-ASSETS.md`.",
        "",
        "Licences are as recorded on Commons at download time. CC BY and CC BY-SA both",
        "require attribution, which is why this file is published at `/credits`.",
        "",
        "| Slug | Source file | Author | Licence |",
        "| --- | --- | --- | --- |",
    ]
    (OUT / "CREDITS.md").write_text("\n".join(header + sorted(credits)) + "\n")

    alts = {slug: alt for slug, (_, alt) in MANIFEST.items() if slug not in missing}
    (ROOT / "src" / "content" / "image-alt.json").write_text(json.dumps(alts, indent=2) + "\n")

    print(f"\n{len(alts)} images, {len(alts)*len(WIDTHS)} files")
    if missing:
        print(f"MISSING: {', '.join(missing)}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
