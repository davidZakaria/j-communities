#!/usr/bin/env python3
"""Generate favicons, OG share card, and j-mark-white.webp for J Communities SEO."""
from __future__ import annotations

import os
import struct
import subprocess
import zlib
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "client" / "public"
BRAND_DIR = PUBLIC / "assets" / "brand"
SLATE = (0x4A, 0x56, 0x62, 255)


def ensure_dir(p: Path) -> None:
    p.mkdir(parents=True, exist_ok=True)


def trim_alpha(im: Image.Image) -> Image.Image:
    if im.mode != "RGBA":
        im = im.convert("RGBA")
    bbox = im.getbbox()
    if not bbox:
        return im
    return im.crop(bbox)


def extract_j_mark(logo_path: Path, out_webp: Path) -> Image.Image:
    """Transparent white J mark from the Communities wordmark lockup."""
    im = Image.open(logo_path).convert("RGBA")
    w, h = im.size
  # Left tile is ~square in the 2800×1184 lockup
    crop = im.crop((0, 0, int(h * 1.02), h))
    crop = trim_alpha(crop)
    ensure_dir(out_webp.parent)
    crop.save(out_webp, "WEBP", quality=92, method=6)
    return crop


def favicon_canvas(size: int, mark: Image.Image) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), SLATE)
    mark_h = int(size * 0.60)
    scale = mark_h / mark.height
    mark_w = int(mark.width * scale)
    resized = mark.resize((mark_w, mark_h), Image.Resampling.LANCZOS)
    x = (size - mark_w) // 2
    y = (size - mark_h) // 2
    canvas.paste(resized, (x, y), resized)
    return canvas


def write_ico(path: Path, sizes: list[int], maker) -> None:
    images = [maker(s).convert("RGBA") for s in sizes]
    entries = []
    offset = 6 + 16 * len(images)
    for size, im in zip(sizes, images):
        rgba = im.tobytes()
        # PNG-compressed inside ICO (Vista+)
        import io

        buf = io.BytesIO()
        im.save(buf, format="PNG")
        png = buf.getvalue()
        entries.append((size, png, offset))
        offset += len(png)

    with path.open("wb") as f:
        f.write(struct.pack("<HHH", 0, 1, len(images)))
        for size, png, off in entries:
            w = 0 if size >= 256 else size
            h = 0 if size >= 256 else size
            f.write(struct.pack("<BBBBHHII", w, h, 0, 0, 1, 32, len(png), off))
        for _, png, _ in entries:
            f.write(png)


def write_favicon_svg(path: Path, png_path: Path) -> None:
    import base64

    data = base64.b64encode(png_path.read_bytes()).decode("ascii")
    path.write_text(
        f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="J Communities">
  <rect width="512" height="512" fill="#4A5662"/>
  <image href="data:image/png;base64,{data}" width="512" height="512"/>
</svg>
""",
        encoding="utf-8",
    )


def composite_og(hero_path: Path, logo_path: Path, out_jpg: Path, out_webp: Path, out_png: Path) -> None:
    hero = Image.open(hero_path).convert("RGB")
    w, h = hero.size
    target_w, target_h = 1200, 630
    scale = max(target_w / w, target_h / h)
    nw, nh = int(w * scale), int(h * scale)
    hero = hero.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = (nh - target_h) // 2
    hero = hero.crop((left, top, left + target_w, top + target_h))

    canvas = hero.convert("RGBA")
    overlay = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    # Soft left mist like the live hero
    for x in range(520):
        a = int(38 * (1 - x / 520))
        draw.line([(x, 0), (x, target_h)], fill=(238, 241, 243, a))
    canvas = Image.alpha_composite(canvas, overlay)

    logo = Image.open(logo_path).convert("RGBA")
    logo = trim_alpha(logo)
    logo_w = int(target_w * 0.34)
    logo_scale = logo_w / logo.width
    logo_h = int(logo.height * logo_scale)
    logo_r = logo.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
    pad = int(target_w * 0.055)
    canvas.paste(logo_r, (pad, pad), logo_r)

    tagline = "BUILDING MORE THAN HOMES. CREATING LIVING EXPERIENCES."
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf", 28)
    except OSError:
        font = ImageFont.load_default()
    text_layer = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    td = ImageDraw.Draw(text_layer)
    margin_x = pad
    margin_y = target_h - int(target_h * 0.22)
    max_w = int(target_w * 0.88)
    words = tagline.split()
    lines: list[str] = []
    line = ""
    for word in words:
        test = f"{line} {word}".strip()
        bbox = td.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_w:
            line = test
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    y = margin_y
    for ln in lines:
        td.text((margin_x, y), ln, fill=(26, 31, 36, 255), font=font)
        y += int(font.size * 1.35) if hasattr(font, "size") else 34

    canvas = Image.alpha_composite(canvas, text_layer)
    rgb = canvas.convert("RGB")
    ensure_dir(out_jpg.parent)
    rgb.save(out_jpg, "JPEG", quality=88, optimize=True, progressive=True)
    rgb.save(out_png, "PNG", optimize=True)
    rgb.save(out_webp, "WEBP", quality=85, method=6)


def main() -> None:
    logo_white = PUBLIC / "brand" / "logo-white.png"
    logo_black = PUBLIC / "brand" / "logo-black.png"
    hero = PUBLIC / "assets" / "look-feel" / "hero.webp"
    mark_webp = BRAND_DIR / "j-mark-white.webp"

    mark = extract_j_mark(logo_white, mark_webp)

    for size, name in [(192, "favicon-192.png"), (512, "favicon-512.png"), (180, "apple-touch-icon.png")]:
        favicon_canvas(size, mark).save(PUBLIC / name, "PNG", optimize=True)

    fav512 = PUBLIC / "favicon-512.png"
    write_ico(PUBLIC / "favicon.ico", [16, 32, 48], lambda s: favicon_canvas(s, mark))
    write_favicon_svg(PUBLIC / "favicon.svg", fav512)

    composite_og(
        hero,
        logo_black,
        PUBLIC / "og-image.jpg",
        PUBLIC / "og-image.webp",
        PUBLIC / "og-image.png",
    )

    jpg_size = (PUBLIC / "og-image.jpg").stat().st_size
    print(f"og-image.jpg: {jpg_size // 1024} KB")
    if jpg_size > 250 * 1024:
        img = Image.open(PUBLIC / "og-image.jpg")
        for q in range(85, 60, -5):
            img.save(PUBLIC / "og-image.jpg", "JPEG", quality=q, optimize=True, progressive=True)
            if (PUBLIC / "og-image.jpg").stat().st_size <= 250 * 1024:
                break
        print(f"og-image.jpg recompressed: {(PUBLIC / 'og-image.jpg').stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()