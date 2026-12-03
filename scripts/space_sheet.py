"""The space sheet: each space place as one good still, labelled (catalog/space-sheet.png), and a phone-size
check sheet that puts a beach still beside every place at 475 px wide (review/space/beach-vs-space-475.png).

usage: python -I scripts/space_sheet.py
Reads stills/ (render them first with render.py stills).
"""
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ST = ROOT / "stills"
BG, INK, DIM, ACC = (18, 18, 24), (236, 230, 216), (150, 146, 140), (255, 190, 120)
PLACES = [
    ("Moon surface", "set moon-surface, costume space-suit (style pass)", "moon-walk-f0160.png"),
    ("Station corridor", "set station-corridor, costume flight-suit", "space-corridor-f0060.png"),
    ("Spacewalk on the hull", "set hull-orbit, costume space-suit, a tether, no gravity", "space-hull-f0040.png"),
    ("Alien world with ruins", "set alien-ruins, costume space-suit", "space-ruins-f0020.png"),
]
BEACH = "shore-skirmish-f0112.png"


def font(size, bold=False):
    for name in (["segoeuib.ttf", "arialbd.ttf"] if bold else []) + ["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def sheet():
    tw, th, pad, cap = 960, 540, 24, 62
    W = pad + 2 * (tw + pad)
    H = 70 + 2 * (th + cap + pad)
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.text((pad, 18), "Space places", fill=INK, font=font(30, True))
    d.text((pad + 230, 28), "space-lab, 2026-11-25: one still per place, from its staging shot", fill=DIM, font=font(18))
    for i, (title, sub, f) in enumerate(PLACES):
        x, y = pad + (i % 2) * (tw + pad), 70 + (i // 2) * (th + cap + pad)
        src = ST / f
        if src.exists():
            im.paste(Image.open(src).convert("RGB").resize((tw, th), Image.LANCZOS), (x, y))
        else:
            d.rectangle((x, y, x + tw, y + th), outline=DIM)
            d.text((x + 20, y + 20), "missing " + f, fill=ACC, font=font(18))
        d.text((x, y + th + 8), title, fill=INK, font=font(24, True))
        d.text((x, y + th + 38), sub + "   (" + f.replace(".png", "") + ")", fill=DIM, font=font(16))
    out = ROOT / "catalog" / "space-sheet.png"
    im.save(out)
    print(out, im.size)


def phone():
    w = 475
    h = round(720 * w / 1280)
    rows = [("beach (reference)", BEACH)] + [(t, f) for t, _, f in PLACES]
    im = Image.new("RGB", (w * 2 + 30, (h + 30) * 3 + 10), BG)
    d = ImageDraw.Draw(im)
    for i, (t, f) in enumerate(rows):
        x, y = 10 + (i % 2) * (w + 10), 10 + (i // 2) * (h + 30)
        src = ST / f
        if src.exists():
            im.paste(Image.open(src).convert("RGB").resize((w, h), Image.LANCZOS), (x, y))
        d.text((x, y + h + 4), t, fill=INK, font=font(15, True))
    out = ROOT / "review" / "space" / "beach-vs-space-475.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out)
    print(out, im.size)


if __name__ == "__main__":
    sheet()
    phone()
