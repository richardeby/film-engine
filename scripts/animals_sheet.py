"""The animals catalog: each animal, and each gait or pose, as a small labelled filmstrip.

usage: python -I animals_sheet.py            -> catalog/animals-sheet.png (+ catalog/animals/<strip>.png)

Each strip is rendered from a staging scene (one browser per scene, closed after it), cropped with
one fixed window (the union of the animal's boxes over the strip, padded) so the motion reads
against the ground. Frame numbers are film frames of that scene.
"""
import base64
import io
import pathlib
import site
import sys
import time

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
TH = 170                 # tile height
ASPECT = 1.25            # tile width / height
LABEL_W = 360


def rng(a, n, s):
    return [a + i * s for i in range(n)]


# (key, label, sub-label, scene, actors, frames)
STRIPS = [
    ("dog-walk", "DOG  walk", "4-beat lateral: LH LF RH RF", "cat-dog", ["dog"], rng(44, 8, 2)),
    ("dog-walk-trot", "DOG  walk -> trot", "speed picks the gait; pattern blends", "cat-dog", ["dog"], rng(80, 8, 3)),
    ("dog-trot", "DOG  trot", "diagonal pairs, short flight", "cat-dog", ["dog"], rng(110, 8, 1)),
    ("dog-gallop", "DOG  gallop", "4-beat, gathered + stretched", "cat-dog", ["dog"], rng(174, 8, 1)),
    ("dog-stop", "DOG  stop and settle", "feet square up one at a time", "cat-dog", ["dog"], rng(228, 8, 4)),
    ("dog-sit", "DOG  sit", "hind feet tuck, haunches down", "cat-dog", ["dog"], rng(261, 8, 5)),
    ("dog-down", "DOG  down", "forefeet walk out, elbows down", "cat-dog", ["dog"], rng(300, 8, 6)),
    ("dog-stand", "DOG  stand up", "", "cat-dog", ["dog"], rng(341, 8, 3)),
    ("dog-bark", "DOG  alert, bark", "ears up, tail up, two barks", "cat-dog", ["dog"], rng(366, 8, 5)),
    ("dog-turn", "DOG  turn on the spot", "head leads, feet step round", "cat-dog", ["dog"], rng(405, 8, 6)),
    ("dog-heel", "DOG  heel", "at the handler's side, his speed", "proof-dog", ["dog", "handler"], rng(30, 8, 4)),
    ("dog-heel-sit", "DOG  he stops: sit, look up", "", "proof-dog", ["dog", "handler"], rng(100, 8, 8)),
    ("dog-jump", "DOG  jump a rock", "hinds drive, fores land first", "proof-dog", ["dog"], rng(212, 8, 3)),
    ("ret-trot", "RETRIEVER  trot -> walk", "2nd type: drop ears, otter tail", "dog-retriever", ["ret"], rng(4, 8, 3)),
    ("ret-sit", "RETRIEVER  sit; black one runs up", "", "dog-retriever", ["ret", "ret2"], rng(90, 8, 7)),
    ("horse-walk", "HORSE  walk", "4-beat, head nods per forefoot", "cat-horse", ["horse"], rng(40, 8, 3)),
    ("horse-trot", "HORSE  trot", "diagonal pairs, head steady", "cat-horse", ["horse"], rng(130, 8, 2)),
    ("horse-canter", "HORSE  canter", "3-beat right lead, neck rocks", "cat-horse", ["horse"], rng(230, 8, 2)),
    ("horse-stand", "HORSE  halt, stand", "tail swish, head, weight shift", "cat-horse", ["horse"], rng(350, 8, 10)),
    ("horse-graze", "HORSE  graze", "", "cat-horse", ["horse"], rng(425, 8, 9)),
    ("rider-trot", "RIDER  trot", "rising trot, hands on the reins", "proof-horse", ["horse"], rng(30, 8, 2)),
    ("rider-canter", "RIDER  canter", "seat goes with the back", "proof-horse", ["horse"], rng(140, 8, 2)),
]
COATS = [
    ("dog-coats", "DOG  coats", "shepherd sable black cream red", "cat-coats", ["dog-shepherd", "dog-sable", "dog-black", "dog-cream", "dog-red"], 10),
    ("horse-coats", "HORSE  coats", "bay chestnut grey black palomino", "cat-coats", ["horse-bay", "horse-chestnut", "horse-grey", "horse-black", "horse-palomino"], 34),
    ("ret-coats", "RETRIEVER  coats", "yellow chocolate black", "cat-coats", ["ret-yellow", "ret-chocolate", "ret-black"], 58),
]


def font(sz, bold=False):
    for f in (["C:/Windows/Fonts/arialbd.ttf"] if bold else []) + ["C:/Windows/Fonts/arial.ttf", "C:/Windows/Fonts/segoeui.ttf"]:
        try:
            return ImageFont.truetype(f, sz)
        except OSError:
            pass
    return ImageFont.load_default()


def grab(page, f):
    page.evaluate(f"window.renderFrame({f})")
    url = page.evaluate("window.grabFrame()")
    return Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")


def window(boxes, W=1280, H=720, pad=0.14):
    x0 = min(b[0] for b in boxes); y0 = min(b[1] for b in boxes); x1 = max(b[2] for b in boxes); y1 = max(b[3] for b in boxes)
    w, h = x1 - x0, y1 - y0
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    h = max(h * (1 + 2 * pad), w * (1 + 2 * pad) / ASPECT, 40)
    w = h * ASPECT
    return (int(cx - w / 2), int(cy - h / 2), int(cx + w / 2), int(cy + h / 2))


def crop(im, box):
    # pad with the edge colour if the window leaves the frame
    W, H = im.size
    out = Image.new("RGB", (box[2] - box[0], box[3] - box[1]), (20, 18, 28))
    sx0, sy0, sx1, sy1 = max(0, box[0]), max(0, box[1]), min(W, box[2]), min(H, box[3])
    if sx1 > sx0 and sy1 > sy0:
        out.paste(im.crop((sx0, sy0, sx1, sy1)), (sx0 - box[0], sy0 - box[1]))
    return out.resize((int(TH * ASPECT), TH), Image.LANCZOS)


def row(label, sub, tiles, nums):
    tw = int(TH * ASPECT)
    img = Image.new("RGB", (LABEL_W + 8 * (tw + 3), TH + 4), (24, 22, 30))
    d = ImageDraw.Draw(img)
    d.text((14, 40), label, fill=(240, 214, 170), font=font(26, True))
    if sub:
        d.text((14, 82), sub, fill=(190, 184, 200), font=font(18))
    f = font(15)
    for i, (t, n) in enumerate(zip(tiles, nums)):
        x = LABEL_W + i * (tw + 3)
        img.paste(t, (x, 2))
        d.text((x + 5, 5), str(n), fill=(255, 236, 160), font=f)
    return img


def main():
    t0 = time.time()
    out_dir = ROOT / "catalog" / "animals"
    out_dir.mkdir(parents=True, exist_ok=True)
    rows = {}
    scenes = []
    for s in STRIPS + COATS:
        if s[3] not in scenes:
            scenes.append(s[3])
    with sync_playwright() as p:
        for sc in scenes:
            br = p.chromium.launch(headless=True, args=ARGS)
            pg = br.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
            pg.goto((ROOT / "index.html").as_uri() + "?scene=" + sc)
            pg.wait_for_function("window.renderFrame !== undefined", timeout=120000)
            err = pg.evaluate("window.ENGINE_ERROR")
            if err:
                print("ENGINE ERROR in", sc, err[:2000])
                br.close()
                continue
            for key, label, sub, scn, actors, frames in STRIPS:
                if scn != sc:
                    continue
                ims, boxes = [], []
                for f in frames:
                    ims.append(grab(pg, f))
                    bx = pg.evaluate(f"window.RENDERER.scene.boxes({f})")
                    boxes += [bx[a] for a in actors if a in bx]
                box = window(boxes)
                tiles = [crop(im, box) for im in ims]
                r = row(label, sub, tiles, frames)
                r.save(out_dir / f"{key}.png")
                rows[key] = r
                print(f"  {key}: frames {frames[0]}..{frames[-1]}", flush=True)
            for key, label, sub, scn, actors, f in COATS:
                if scn != sc:
                    continue
                im = grab(pg, f)
                bx = pg.evaluate(f"window.RENDERER.scene.boxes({f})")
                tiles = [crop(im, window([bx[a]], pad=0.1)) for a in actors]
                r = row(label, sub, tiles, [a.split("-", 1)[1] for a in actors])
                r.save(out_dir / f"{key}.png")
                rows[key] = r
                print(f"  {key}", flush=True)
            br.close()
    order = [s[0] for s in STRIPS[:15]] + ["dog-coats", "ret-coats"] + [s[0] for s in STRIPS[15:]] + ["horse-coats"]
    order = [k for k in order if k in rows]
    W = max(rows[k].size[0] for k in order)
    head = 70
    sheet = Image.new("RGB", (W, head + sum(rows[k].size[1] + 2 for k in order)), (14, 12, 18))
    d = ImageDraw.Draw(sheet)
    d.text((14, 16), "Animals  -  engine v3 animals lab: working dogs (shepherd, retriever), a horse with a rider (shore-dawn set)", fill=(250, 226, 180), font=font(30, True))
    y = head
    for k in order:
        sheet.paste(rows[k], (0, y))
        y += rows[k].size[1] + 2
    sheet.save(ROOT / "catalog" / "animals-sheet.png")
    small = sheet.resize((1400, round(sheet.size[1] * 1400 / sheet.size[0])), Image.LANCZOS)
    small.save(ROOT / "catalog" / "animals-sheet-small.png")
    print("catalog/animals-sheet.png", sheet.size, f"in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
