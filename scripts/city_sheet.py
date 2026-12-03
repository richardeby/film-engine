"""The city sheet: each city place as one good still, labelled, plus the street clothes lineup.

usage: python -I scripts/city_sheet.py      -> catalog/city-sheet.png
Reads the stills in stills/ (render them first with render.py stills) and catalog/costumes/street.png.
"""
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
BG, INK, DIM, ACC = (18, 18, 24), (236, 230, 216), (150, 146, 140), (255, 190, 120)
PLACES = [
    ("Neon street, night rain", "sets/neon-street  -  down the street: blade signs, wet road, the sedan's tail lamps", "stills/city-street-f0110.png"),
    ("Neon street, across", "the shop fronts, umbrellas, the sedan coming in with its headlamps", "stills/city-street-f0062.png"),
    ("Rooftops at dusk", "sets/roof-dusk  -  the leap across the gap, against the sky", "stills/city-roofs-f0084.png"),
    ("Rooftops, the run", "the skyline, water tower, vents; the sun in a gap of the skyline", "stills/city-roofs-f0030.png"),
    ("Safehouse", "sets/safehouse  -  blinds and neon, the board of maps and photos, the desk lamp", "stills/city-safehouse-f0010.png"),
    ("Safehouse, the talk", "over the contact's shoulder onto the agent", "stills/city-safehouse-f0090.png"),
]


def font(size, bold=False):
    for name in (["segoeuib.ttf", "arialbd.ttf"] if bold else []) + ["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def main():
    tw, th = 760, 428
    cols, pad, head = 2, 18, 64
    extra = [("Street clothes", "costumes/street  -  jacket, hoodie (hood up), long coat with fedora, hoodie with beanie", ROOT / "catalog" / "costumes" / "street.png"),
             ("Umbrella", "props/umbrella  -  held overhead, the forearm raised", ROOT / "catalog" / "props" / "umbrella.png")]
    items = [(t, s2, ROOT / p2) for t, s2, p2 in PLACES] + [e for e in extra if e[2].exists()]
    rows = (len(items) + cols - 1) // cols
    W = pad + cols * (tw + pad)
    H = head + rows * (th + 58 + pad) + pad
    sheet = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(sheet)
    d.text((pad, 14), "City places", fill=INK, font=font(30, True))
    d.text((pad + 190, 24), "neon street in night rain, rooftops at dusk, a safehouse  -  coded-film engine v3, city lab", fill=DIM, font=font(17))
    for i, (title, sub, path) in enumerate(items):
        x = pad + (i % cols) * (tw + pad)
        y = head + (i // cols) * (th + 58 + pad)
        im = Image.open(path).convert("RGB")
        if "catalog" in str(path):   # a catalog sheet: drop its own header and the label strip, keep the picture
            w0, h0 = im.size
            im = im.crop((0, int(h0 * 0.11), w0, int(h0 * 0.88)))
        k = max(tw / im.size[0], th / im.size[1])   # cover the tile, centred
        im = im.resize((max(tw, round(im.size[0] * k)), max(th, round(im.size[1] * k))), Image.LANCZOS)
        ox, oy = (im.size[0] - tw) // 2, (im.size[1] - th) // 2
        im = im.crop((ox, oy, ox + tw, oy + th))
        sheet.paste(im, (x, y))
        d.text((x, y + th + 6), title, fill=ACC, font=font(20, True))
        d.text((x, y + th + 32), sub, fill=DIM, font=font(15))
    out = ROOT / "catalog" / "city-sheet.png"
    sheet.save(out)
    print(out, sheet.size)


if __name__ == "__main__":
    main()
