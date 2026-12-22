#!/usr/bin/env python3
"""Generate favicons and OG share card for J Communities SEO.

IMPORTANT: Never overwrite client/public/assets/brand/j-mark-white.webp — load it as-is.
"""
from __future__ import annotations

import struct
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "client" / "public"
BRAND_DIR = PUBLIC / "assets" / "brand"
MARK_PATH = BRAND_DIR / "j-mark-white.webp"
SLATE = (0x4A, 0x56, 0x62, 255)
WHITE = (0xFF, 0xFF, 0xFF, 255)
CHARCOAL = (0x2F, 0x35, 0x39, 255)
# Mark height as a share of the square canvas (Apple-style margin inside Google’s round mask).
FAVICON_MARK_RATIO = 0.60


def trim_alpha(im: Image.Image) -> Image.Image:
    if im.mode != "RGBA":
        im = im.convert("RGBA")
    bbox = im.getbbox()
    if not bbox:
        return im
    return im.crop(bbox)


def load_j_mark() -> Image.Image:
    if not MARK_PATH.is_file():
        raise SystemExit(f"Missing brand mark (restore from main): {MARK_PATH}")
    return trim_alpha(Image.open(MARK_PATH).convert("RGBA"))


def load_favicon_mark() -> Image.Image:
    """White knock-out mark recolored to slate for crisp favicons on #FFFFFF."""
    mark = load_j_mark()
    px = mark.load()
    for y in range(mark.height):
        for x in range(mark.width):
            _r, _g, _b, a = px[x, y]
            if a > 10:
                px[x, y] = (*SLATE[:3], a)
    return mark


def favicon_canvas(size: int, mark: Image.Image) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), WHITE)
    mark_h = int(size * FAVICON_MARK_RATIO)
    scale = mark_h / mark.height
    mark_w = max(1, int(mark.width * scale))
    resized = mark.resize((mark_w, mark_h), Image.Resampling.LANCZOS)
    x = (size - mark_w) // 2
    # Slight upward nudge so the serif reads centered in circular crops.
    y = (size - mark_h) // 2 - max(1, int(size * 0.013))
    canvas.paste(resized, (x, y), resized)
    return canvas


def write_ico(path: Path, sizes: list[int], maker) -> None:
    import io

    entries = []
    offset = 6 + 16 * len(sizes)
    pngs = []
    for size in sizes:
        buf = io.BytesIO()
        maker(size).convert("RGBA").save(buf, format="PNG")
        png = buf.getvalue()
        pngs.append((size, png, offset))
        offset += len(png)

    with path.open("wb") as f:
        f.write(struct.pack("<HHH", 0, 1, len(sizes)))
        for size, png, off in pngs:
            w = 0 if size >= 256 else size
            h = 0 if size >= 256 else size
            f.write(struct.pack("<BBBBHHII", w, h, 0, 0, 1, 32, len(png), off))
        for _, png, _ in pngs:
            f.write(png)


def write_favicon_svg(path: Path, png_path: Path) -> None:
    import base64

    data = base64.b64encode(png_path.read_bytes()).decode("ascii")
    path.write_text(
        f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="J Communities">
  <rect width="512" height="512" fill="#FFFFFF"/>
  <image href="data:image/png;base64,{data}" width="512" height="512"/>
</svg>
""",
        encoding="utf-8",
    )


def apply_hero_deck_grade(im: Image.Image) -> Image.Image:
    im = ImageEnhance.Brightness(im).enhance(0.94)
    im = ImageEnhance.Color(im).enhance(0.48)
    im = ImageEnhance.Contrast(im).enhance(1.03)
    return im


def crop_hero_cover_right(hero: Image.Image, target_w: int = 1200, target_h: int = 630) -> Image.Image:
    w, h = hero.size
    scale = max(target_w / w, target_h / h)
    nw, nh = int(w * scale), int(h * scale)
    scaled = hero.resize((nw, nh), Image.Resampling.LANCZOS)
    left = max(0, nw - target_w)
    top = max(0, (nh - target_h) // 2)
    return scaled.crop((left, top, left + target_w, top + target_h))


def serif_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in (
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
    ):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def draw_brand_lockup(canvas: Image.Image, mark: Image.Image, pad: int) -> None:
    badge = int(canvas.width * 0.085)
    badge_img = Image.new("RGBA", (badge, badge), SLATE)
    mark_h = int(badge * 0.60)
    scale = mark_h / mark.height
    mark_w = max(1, int(mark.width * scale))
    resized = mark.resize((mark_w, mark_h), Image.Resampling.LANCZOS)
    bx = (badge - mark_w) // 2
    by = (badge - mark_h) // 2
    badge_img.paste(resized, (bx, by), resized)

    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    layer.paste(badge_img, (pad, pad), badge_img)
    draw = ImageDraw.Draw(layer)
    font = serif_font(int(badge * 0.22))
    word = "COMMUNITIES"
    text_x = pad + badge + int(badge * 0.18)
    text_y = pad + int(badge * 0.36)
    draw.text((text_x, text_y), word, fill=CHARCOAL, font=font)
    canvas.alpha_composite(layer)


def draw_headline(canvas: Image.Image, pad: int) -> None:
    lines = ["BUILDING MORE THAN", "HOMES.", "CREATING LIVING", "EXPERIENCES."]
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    font = serif_font(34)
    max_x = int(canvas.width * 0.52) - pad
    y = canvas.height - pad - int(font.size * 1.35) * len(lines) - 8
    for line in lines:
        draw.text((pad, y), line, fill=CHARCOAL, font=font)
        y += int(font.size * 1.35)

    # Clip visually to left 52% by relying on placement only
    canvas.alpha_composite(layer)


def composite_og(hero_path: Path, out_jpg: Path, out_webp: Path, out_png: Path, mark: Image.Image) -> None:
    hero = Image.open(hero_path).convert("RGB")
    cropped = crop_hero_cover_right(hero)
    graded = apply_hero_deck_grade(cropped)
    canvas = graded.convert("RGBA")
    pad = int(canvas.width * 0.055)
    draw_brand_lockup(canvas, mark, pad)
    draw_headline(canvas, pad)

    rgb = canvas.convert("RGB")
    out_jpg.parent.mkdir(parents=True, exist_ok=True)
    rgb.save(out_jpg, "JPEG", quality=88, optimize=True, progressive=True)
    rgb.save(out_png, "PNG", optimize=True)
    rgb.save(out_webp, "WEBP", quality=85, method=6)


def main() -> None:
    mark = load_j_mark()
    favicon_mark = load_favicon_mark()
    hero = PUBLIC / "assets" / "look-feel" / "hero.webp"

    for size, name in [(192, "favicon-192.png"), (512, "favicon-512.png"), (180, "apple-touch-icon.png")]:
        favicon_canvas(size, favicon_mark).save(PUBLIC / name, "PNG", optimize=True)

    fav512 = PUBLIC / "favicon-512.png"
    write_ico(PUBLIC / "favicon.ico", [16, 32, 48], lambda s: favicon_canvas(s, favicon_mark))
    write_favicon_svg(PUBLIC / "favicon.svg", fav512)

    composite_og(
        hero,
        PUBLIC / "og-image.jpg",
        PUBLIC / "og-image.webp",
        PUBLIC / "og-image.png",
        mark,
    )

    jpg_size = (PUBLIC / "og-image.jpg").stat().st_size
    print(f"og-image.jpg: {jpg_size // 1024} KB (mark from {MARK_PATH.name}, not modified)")
    if jpg_size > 250 * 1024:
        img = Image.open(PUBLIC / "og-image.jpg")
        for q in range(85, 60, -5):
            img.save(PUBLIC / "og-image.jpg", "JPEG", quality=q, optimize=True, progressive=True)
            if (PUBLIC / "og-image.jpg").stat().st_size <= 250 * 1024:
                break


if __name__ == "__main__":
    main()