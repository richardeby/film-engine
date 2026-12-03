"""The transit lab's sheet: each new place as its best stills, labelled, beside the neon street (the reference).

usage: python -I scripts/transit_sheet.py      -> catalog/transit-sheet.png (and catalog/transit-sheet-475.png: the
                                                   same stills at phone width, to judge them as the film is seen)
Reads stills already rendered into stills/ (render.py stills); renders nothing itself.
"""
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ROWS = [
    ("Reference: neon street (city lab)", ["city-street-f0110"]),
    ("1  Docks at night  (docks-night, container prop)", ["docks-sneak-f0036", "docks-sneak-f0119"]),
    ("2  Subway station  (subway-station)", ["subway-arrival-f0050", "subway-arrival-f0125"]),
    ("3  Train roof at dusk  (train-roof)", ["train-roof-run-f0030", "train-roof-run-f0100"]),
    ("4  Casino hall  (casino-hall, evening costume)", ["casino-night-f0030", "casino-night-f0110"]),
]


def font(sz):
    for name in ("bahnschrift.ttf", "arial.ttf"):
        try:
            return ImageFont.truetype(name, sz)
        except OSError:
            pass
    return ImageFont.load_default()


def sheet(tile_w, out, pad=10, head=34):
    tile_h = round(tile_w * 720 / 1280)
    cols = 2
    W = pad + cols * (tile_w + pad)
    H = pad + len(ROWS) * (head + tile_h + pad)
    im = Image.new("RGB", (W, H), (18, 18, 22))
    d = ImageDraw.Draw(im)
    f = font(max(14, tile_w // 34))
    y = pad
    for label, names in ROWS:
        d.text((pad, y + 6), label, fill=(236, 210, 160), font=f)
        y += head
        for i, n in enumerate(names):
            src = Image.open(ROOT / "stills" / f"{n}.png").convert("RGB").resize((tile_w, tile_h), Image.LANCZOS)
            im.paste(src, (pad + i * (tile_w + pad), y))
            d.text((pad + i * (tile_w + pad) + 6, y + tile_h - 20), n, fill=(200, 200, 200), font=font(12))
        y += tile_h + pad
    im.save(out)
    print("sheet", out, im.size)


if __name__ == "__main__":
    sheet(640, ROOT / "catalog" / "transit-sheet.png")
    sheet(475, ROOT / "catalog" / "transit-sheet-475.png")
