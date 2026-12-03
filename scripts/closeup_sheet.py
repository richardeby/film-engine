"""[closeup-lab] The faces and hands catalog sheets, and the close-up sheet.

usage (always with python -I):
  closeup_sheet.py faces     catalog/faces.png   each expression (rows) on five people (columns), close-up size
  closeup_sheet.py hands     catalog/hands.png   each hand pose (columns), two skin tones (rows)
  closeup_sheet.py best      catalog/closeup-sheet.png   the best close shots, labelled (from stills/)
catalog.py runs the first two as its 'faces' and 'hands' sections (--only faces,hands).
One browser at a time; each is closed as soon as its frames are grabbed.
"""
import base64
import io
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "catalog"
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
BG = (24, 22, 28)
EXPR = ["neutral", "fear", "anger", "grief", "resolve", "smile", "surprise"]
POSES = ["relaxed", "fist", "point", "open", "grip", "reach"]


def font(sz):
    for f in ("arial.ttf", "segoeui.ttf"):
        try:
            return ImageFont.truetype(f, sz)
        except OSError:
            pass
    return ImageFont.load_default()


HEADS = """(f) => { window.renderFrame(f); const R = window.RENDERER, W = R.scene.W, cam = R.cam, out = {};
  for (const A of W.actors) { const S = A.frames[W.curFi]; if (!S) continue;
    const h = cam.pk(S.head[0], S.head[1], S.head[2], false);
    const hand = S.arms.map((a) => { const p = [a.wr[0] + a.hd[0] * A.B.hand * 0.5, a.wr[1] + a.hd[1] * A.B.hand * 0.5, a.wr[2] + a.hd[2] * A.B.hand * 0.5]; const q = cam.pk(p[0], p[1], p[2], false); return [q[0], q[1], A.B.hand * q[3]]; });
    out[A.name] = { head: [h[0], h[1], A.B.headR * h[3]], hand }; }
  return out; }"""


def grab_frames(scene, frames):
    """[(image, positions)] for each frame, in one browser that is closed right after"""
    res = []
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True, args=ARGS)
        pg = b.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
        pg.goto((ROOT / "index.html").as_uri() + "?scene=" + scene, timeout=120000)
        pg.wait_for_function("window.renderFrame !== undefined", timeout=120000)
        err = pg.evaluate("window.ENGINE_ERROR")
        if err:
            b.close()
            raise SystemExit("ENGINE ERROR " + err[:2000])
        for f in frames:
            pos = pg.evaluate(HEADS, f)
            url = pg.evaluate("window.grabFrame()")
            im = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")
            res.append((im, pos))
        b.close()
    return res


def crop_at(im, cx, cy, half, size):
    return im.crop((int(cx - half), int(cy - half), int(cx + half), int(cy + half))).resize((size, size), Image.LANCZOS)


def faces():
    frames = [12 + 24 * i for i in range(len(EXPR))]
    beach = grab_frames("cu-faces", frames)
    neon = grab_frames("cu-faces&set=neon", frames)
    cols = [("p1", beach, "fair, 25, short"), ("p2", beach, "deep, 50, beard"), ("p3", beach, "olive, teen, long"),
            ("p4", beach, "tan, 75, grey"), ("p2", neon, "hood, neon street"), ("p3", neon, "neon street")]
    T, LW, HH = 190, 96, 26
    sheet = Image.new("RGB", (LW + len(cols) * (T + 4), HH + len(EXPR) * (T + 4)), BG)
    d = ImageDraw.Draw(sheet)
    f1, f2 = font(15), font(13)
    for c, (name, src, lab) in enumerate(cols):
        d.text((LW + c * (T + 4) + 4, 5), lab, fill=(230, 220, 200), font=f2)
    for r, e in enumerate(EXPR):
        d.text((6, HH + r * (T + 4) + T // 2 - 8), e, fill=(240, 230, 210), font=f1)
        for c, (name, src, lab) in enumerate(cols):
            im, pos = src[r]
            hx, hy, ry = pos[name]["head"]
            sheet.paste(crop_at(im, hx, hy + ry * 0.12, ry * 1.45, T), (LW + c * (T + 4), HH + r * (T + 4)))
    OUT.mkdir(exist_ok=True)
    sheet.save(OUT / "faces.png")
    sheet.resize((475, round(sheet.size[1] * 475 / sheet.size[0])), Image.LANCZOS).save(OUT / "faces-475.png")
    return [f"{e}" for e in EXPR]


def hands():
    frames = [19 + 24 * i for i in range(len(POSES))]
    rows = [("cu-hands", "tan, beach"), ("cu-hands&skin=%23e6b898", "fair, beach"), ("cu-hands&set=neon&skin=%2364381f", "deep, neon street")]
    T, LW, HH = 200, 120, 26
    sheet = Image.new("RGB", (LW + len(POSES) * (T + 4), HH + len(rows) * (T + 4)), BG)
    d = ImageDraw.Draw(sheet)
    f1, f2 = font(15), font(13)
    for c, p in enumerate(POSES):
        d.text((LW + c * (T + 4) + 4, 5), p, fill=(240, 230, 210), font=f1)
    for r, (scene, lab) in enumerate(rows):
        got = grab_frames(scene, frames)
        d.text((6, HH + r * (T + 4) + T // 2 - 8), lab, fill=(230, 220, 200), font=f2)
        for c, (im, pos) in enumerate(got):
            hx, hy, hl = pos["h"]["hand"][1]
            sheet.paste(crop_at(im, hx, hy, hl * 0.85, T), (LW + c * (T + 4), HH + r * (T + 4)))
    OUT.mkdir(exist_ok=True)
    sheet.save(OUT / "hands.png")
    sheet.resize((475, round(sheet.size[1] * 475 / sheet.size[0])), Image.LANCZOS).save(OUT / "hands-475.png")
    return POSES


BEST = [
    ("proof-neon-talk-f0018.png", "two-shot, neon rain: she speaks, he is afraid"),
    ("proof-neon-talk-f0050.png", "medium close-up: she points down the street"),
    ("proof-neon-talk-f0076.png", "close-up under the hood: fear"),
    ("proof-neon-talk-f0104.png", "close-up under the hood: resolve, 'Then we go.'"),
    ("proof-neon-talk-f0125.png", "close-up: she takes it in"),
    ("proof-beach-hands-f0024.png", "beach at dawn: the giver's grip"),
    ("proof-beach-hands-f0031.png", "the open hand reaches and closes"),
    ("proof-beach-hands-f0036.png", "the giver lets go"),
]


def best():
    W2, H2 = 640, 360
    cols = 2
    rows = (len(BEST) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (W2 + 6), rows * (H2 + 30)), BG)
    d = ImageDraw.Draw(sheet)
    f1 = font(16)
    for i, (fn, lab) in enumerate(BEST):
        p = ROOT / "stills" / fn
        if not p.exists():
            continue
        im = Image.open(p).convert("RGB").resize((W2, H2), Image.LANCZOS)
        x, y = (i % cols) * (W2 + 6), (i // cols) * (H2 + 30)
        sheet.paste(im, (x, y + 26))
        d.text((x + 6, y + 4), lab, fill=(240, 230, 210), font=f1)
    sheet.save(OUT / "closeup-sheet.png")
    sheet.resize((475, round(sheet.size[1] * 475 / sheet.size[0])), Image.LANCZOS).save(OUT / "closeup-sheet-475.png")


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "faces"
    {"faces": faces, "hands": hands, "best": best}[what]()
    print("wrote", what)
