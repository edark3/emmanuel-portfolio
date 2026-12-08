#!/usr/bin/env python3
"""Turn picked frames into files this site can serve, or into Instagram crops.

    Web (default):  python3 scripts/optimize-photos.py grad ~/Desktop/"Sam's Grad"/IMG_01.JPG ...
    Instagram:      python3 scripts/optimize-photos.py --ig -o ~/Desktop/ig-grad grad <files...>

Web mode writes public/photos/<section>/<section>-<source name>.webp at q80,
longest edge 1600px for a portrait frame and 2400px for a landscape one, since
landscape frames are shown about twice as wide. That is enough for a full-width
phone and the grid on a laptop, and small enough that a 15 frame set is a few
MB. It then prints the lines to paste into app/photos/photos.ts.

Web files are named after the frame they came from, never after their place
on the page. Numbering by position means reordering the gallery rewrites
different pictures under the same URLs, and browsers and the CDN cache those
URLs hard, so visitors keep seeing the old set. Order lives in photos.ts,
where changing it costs nothing.

Instagram mode writes 1080x1350 JPEGs, the 4:5 crop at the size Instagram
serves, numbered in the order given so they upload in sequence. Those do not
belong in the repo, so -o is required.

Neither mode writes any metadata. A camera stamps GPS coordinates and a body
serial into every frame, and a shoot location has no business in a public
file. Pillow writes no EXIF unless handed some, so dropping it is the default
rather than a step that can be forgotten.

One trap this avoids: a camera records rotation as an EXIF flag and leaves the
pixels on their side. Discarding that flag without first rotating the pixels
turns every portrait frame 90 degrees. exif_transpose bakes the rotation in
before the flag goes.

Needs Pillow: pip3 install Pillow
"""

import argparse
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is not installed. Run: pip3 install Pillow")

# Longest edge, by how the frame was shot. A portrait tile is at most a third
# of the grid wide, so 1600 still covers it at 2x. A landscape frame leads at
# the full width of the page, which is roughly twice that, so it gets more
# pixels rather than being upscaled by the browser on a retina screen.
WEB_EDGE_PORTRAIT = 1600
WEB_EDGE_LANDSCAPE = 2400
WEB_QUALITY = 80

IG_W, IG_H = 1080, 1350
IG_QUALITY = 92

# People stand with their heads near the top of a portrait frame, so a centred
# vertical crop takes the chin and leaves the floor. Cut at 35% from the top.
TOP_BIAS = 0.35

REPO_ROOT = Path(__file__).resolve().parent.parent


def load(path: Path) -> Image.Image:
    with Image.open(path) as im:
        return ImageOps.exif_transpose(im).convert("RGB")


def web(src: Path, dst: Path) -> None:
    im = load(src)
    edge = WEB_EDGE_LANDSCAPE if im.width > im.height else WEB_EDGE_PORTRAIT
    im.thumbnail((edge, edge), Image.LANCZOS)
    im.save(dst, "WEBP", quality=WEB_QUALITY, method=6)


def instagram(src: Path, dst: Path) -> None:
    im = load(src)

    # Scale so the frame covers 4:5, then take the excess off one axis.
    scale = max(IG_W / im.width, IG_H / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)

    left = (im.width - IG_W) // 2
    top = int((im.height - IG_H) * TOP_BIAS)
    im.crop((left, top, left + IG_W, top + IG_H)).save(
        dst, "JPEG", quality=IG_QUALITY, optimize=True, subsampling=0
    )


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--ig", action="store_true", help="Instagram 4:5 crops instead of web WebP")
    ap.add_argument("-o", dest="out", help="output directory, required with --ig")
    ap.add_argument("section", help="the section id in photos.ts, e.g. grad or sports")
    ap.add_argument("images", nargs="+")
    args = ap.parse_args()

    if args.ig:
        if not args.out:
            ap.error("--ig needs -o <dir>: Instagram crops stay out of the repo")
        out = Path(args.out).expanduser()
    else:
        out = REPO_ROOT / "public" / "photos" / args.section

    out.mkdir(parents=True, exist_ok=True)

    written = []
    for i, raw in enumerate(args.images, start=1):
        src = Path(raw).expanduser()
        if not src.is_file():
            print(f"skip (not a file): {src}", file=sys.stderr)
            continue

        if args.ig:
            # Instagram uploads in filename order, so here position is the name.
            dst = out / f"{i:02d}.jpg"
            instagram(src, dst)
        else:
            stem = re.sub(r"[^a-z0-9]+", "-", src.stem.lower()).strip("-")
            dst = out / f"{args.section}-{stem}.webp"
            web(src, dst)

        written.append(dst)
        print(f"{dst.stat().st_size / 1024:7.0f}K  {dst}")

    print(f"\n{len(written)} file(s) written to {out}")

    if not args.ig and written:
        print(f"\nNow list them in app/photos/photos.ts under the '{args.section}' section:\n")
        for dst in written:
            print(f"      {{ src: '/photos/{args.section}/{dst.name}', alt: '' }},")


if __name__ == "__main__":
    main()
