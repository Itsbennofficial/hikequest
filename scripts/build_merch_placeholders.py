"""Generate branded merchandise placeholder tiles.

The client supplied no product photography. Rather than dressing the shop in a
stock photo of somebody else's t-shirt, each product gets a branded tile that
reads as deliberate. Replace these with real product shots before launch.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
LOGO = ROOT / "public" / "brand" / "logo.png"

FOREST = (5, 40, 8)
GREEN = (38, 110, 26)
LIME = (136, 187, 56)
SAND = (244, 200, 39)

BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

PRODUCTS = [
    ("merch-tee", "TRAIL TEE", GREEN),
    ("merch-hoodie", "SUMMIT HOODIE", FOREST),
    ("merch-cap", "TRAIL CAP", (28, 83, 23)),
    ("merch-bottle", "STEEL BOTTLE", (60, 118, 5)),
]

W, H = 1200, 1200


def tile(label: str, bg: tuple[int, int, int]) -> Image.Image:
    img = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(img)

    # Diagonal band for a bit of structure behind the badge.
    d.polygon([(0, H), (0, int(H * 0.62)), (W, int(H * 0.34)), (W, H)],
              fill=tuple(min(255, c + 14) for c in bg))

    logo = Image.open(LOGO).convert("RGBA").resize((520, 520), Image.LANCZOS)
    img.paste(logo, ((W - 520) // 2, 210), logo)

    f_label = ImageFont.truetype(BOLD, 62)
    f_note = ImageFont.truetype(REG, 30)

    def centre(text: str, font: ImageFont.FreeTypeFont, y: int, fill):
        w = d.textbbox((0, 0), text, font=font)[2]
        d.text(((W - w) // 2, y), text, font=font, fill=fill)

    centre(label, f_label, 810, SAND)
    centre("HIKEQUEST TOURS AND SAFARIS", f_note, 895, LIME)
    d.line([(W // 2 - 90, 960), (W // 2 + 90, 960)], fill=LIME, width=4)
    centre("product photo to follow", ImageFont.truetype(REG, 26), 1000, (255, 255, 255, 160))
    return img


def main() -> None:
    for slug, label, bg in PRODUCTS:
        img = tile(label, bg)
        for w in (1600, 800):
            size = min(w, W)
            img.resize((size, size), Image.LANCZOS).save(
                OUT / f"{slug}-{w}.webp", "WEBP", quality=88, method=6
            )
        print(f"  {slug}: {label}")


if __name__ == "__main__":
    main()
