"""Render frames of index.html?scene=<name> in headless Chromium at 1280x720.

usage (always with python -I):
  render.py stills <scene> <outdir> f1 f2 ...          full-size PNG + a 475 px wide copy of each frame
  render.py strip  <scene> <outfile> start count [step] [x0 y0 x1 y1]
                                                        consecutive frames side by side (optionally cropped)
  render.py all    <scene> <outdir>                     every frame f0000.png ... (for the mp4)
  render.py probe  <scene> f1 f2 ...                    print the engine's foot-plant / contact report

Frames are read straight from the canvas with toDataURL (much faster than a page screenshot).
"""
import base64
import io
import json
import pathlib
import site
import sys
import time

# -I hides the user site-packages, where Playwright (and Pillow) live; add exactly that folder back.
sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]


def explain_sync():  # [explain-lab] explain/<film>/script.json + timing.json -> explain/_films.js (the page can't read JSON)
    import importlib.util as u  # [explain-lab] loaded by path: python -I leaves scripts/ off sys.path
    f = ROOT / "scripts" / "explain_sync.py"  # [explain-lab]
    if f.exists(): s = u.spec_from_file_location("explain_sync", f); m = u.module_from_spec(s); s.loader.exec_module(m); m.sync()  # [explain-lab]
def open_page(p, scene):
    explain_sync()  # [explain-lab] before every render, so a new timing.json is used at once
    browser = p.chromium.launch(headless=True, args=ARGS)
    page = browser.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
    logs = []
    page.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
    page.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
    page.goto((ROOT / "index.html").as_uri() + "?scene=" + scene)
    page.wait_for_function("window.renderFrame !== undefined", timeout=120000)
    err = page.evaluate("window.ENGINE_ERROR")
    if err:
        print("ENGINE ERROR:\n" + err[:6000])
        for line in logs:
            print(line)
        browser.close()
        sys.exit(1)
    return browser, page, logs


def grab(page, f):
    ms = page.evaluate(f"window.renderFrame({f})")
    url = page.evaluate("window.grabFrame()")
    im = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1])))
    return im.convert("RGB"), ms


def flush_logs(logs):
    for line in logs:
        if "error" in line.lower() or "warn" in line.lower() or "[log]" in line.lower():
            print(line)
    logs.clear()


def main():
    mode, scene = sys.argv[1], sys.argv[2]
    t0 = time.time()
    with sync_playwright() as p:
        browser, page, logs = open_page(p, scene)
        total = page.evaluate("window.FRAMES")
        if mode == "stills":
            out = pathlib.Path(sys.argv[3]); out.mkdir(parents=True, exist_ok=True)
            for a in sys.argv[4:]:
                f = int(a)
                im, ms = grab(page, f)
                im.save(out / f"{scene.replace(chr(47), chr(95))}-f{f:04d}.png")
                im.resize((475, round(720 * 475 / 1280)), Image.LANCZOS).save(out / f"{scene.replace(chr(47), chr(95))}-f{f:04d}-475.png")
                print(f"frame {f}: {ms:.0f} ms")
        elif mode == "strip":
            outfile = pathlib.Path(sys.argv[3]); outfile.parent.mkdir(parents=True, exist_ok=True)
            start, count = int(sys.argv[4]), int(sys.argv[5])
            step = int(sys.argv[6]) if len(sys.argv) > 6 else 1
            crop = tuple(int(v) for v in sys.argv[7:11]) if len(sys.argv) > 10 else None
            tiles = []
            for i in range(count):
                im, _ = grab(page, min(start + i * step, total - 1))
                if crop:
                    im = im.crop(crop)
                tiles.append(im)
            w, h = tiles[0].size
            scale = min(1.0, 2400 / (w * count))
            tw, th = int(w * scale), int(h * scale)
            sheet = Image.new("RGB", (tw * count + 2 * (count - 1), th), (255, 255, 255))
            d = ImageDraw.Draw(sheet)
            for i, im in enumerate(tiles):
                sheet.paste(im.resize((tw, th), Image.LANCZOS), (i * (tw + 2), 0))
                d.text((i * (tw + 2) + 4, 4), str(start + i * step), fill=(255, 255, 0))
            sheet.save(outfile)
            print("strip", outfile, sheet.size)
        elif mode == "all":
            out = pathlib.Path(sys.argv[3]); out.mkdir(parents=True, exist_ok=True)
            js = 0.0
            for f in range(total):
                im, ms = grab(page, f)
                js += ms
                im.save(out / f"f{f:04d}.png", compress_level=1)
                if f % 48 == 0 or f == total - 1:
                    print(f"  frame {f}/{total - 1}  elapsed {time.time() - t0:.1f}s", flush=True)
            print(f"JS render avg {js / max(total, 1):.0f} ms/frame")
        elif mode in ("crop", "cropstrip"):
            # crop <scene> <outfile> <actor[,actor2]> <size_px> f1 f2 ...  |  cropstrip <scene> <outfile> <actors> <size> start count [step]
            outfile = pathlib.Path(sys.argv[3]); outfile.parent.mkdir(parents=True, exist_ok=True)
            names = sys.argv[4].split(",")
            size = int(sys.argv[5])
            if mode == "crop":
                frames = [int(a) for a in sys.argv[6:]]
            else:
                start, count = int(sys.argv[6]), int(sys.argv[7])
                step = int(sys.argv[8]) if len(sys.argv) > 8 else 1
                frames = [min(start + i * step, total - 1) for i in range(count)]
            tiles, boxes = [], []
            for f in frames:
                im, _ = grab(page, f)
                bx = page.evaluate(f"window.RENDERER.scene.boxes({f})")
                bs = [bx[n] for n in names if n in bx]
                tiles.append(im); boxes.append(bs)
            # one fixed crop window per sheet (so motion reads against the ground), centred on the union of boxes
            allb = [b for bs in boxes for b in bs]
            x0 = min(b[0] for b in allb); y0 = min(b[1] for b in allb); x1 = max(b[2] for b in allb); y1 = max(b[3] for b in allb)
            if mode == "crop":
                crops = []
                for im, bs in zip(tiles, boxes):
                    cx = (min(b[0] for b in bs) + max(b[2] for b in bs)) / 2; cy = (min(b[1] for b in bs) + max(b[3] for b in bs)) / 2
                    h = max(max(b[3] for b in bs) - min(b[1] for b in bs), 40) * 1.5
                    w = max(h * size / size, (max(b[2] for b in bs) - min(b[0] for b in bs)) * 1.3)
                    s = max(w, h)
                    crops.append(im.crop((int(cx - s / 2), int(cy - s / 2), int(cx + s / 2), int(cy + s / 2))).resize((size, size), Image.LANCZOS))
            else:
                cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
                h = max(y1 - y0, 40) * 1.25
                w = max(x1 - x0 + 20, h * 0.6)
                crops = [im.crop((int(cx - w / 2), int(cy - h / 2), int(cx + w / 2), int(cy + h / 2))) for im in tiles]
                sc = size / crops[0].size[1]
                crops = [c.resize((max(1, int(c.size[0] * sc)), size), Image.LANCZOS) for c in crops]
            tw, th = crops[0].size
            sheet = Image.new("RGB", (tw * len(crops) + 2 * (len(crops) - 1), th), (255, 255, 255))
            d = ImageDraw.Draw(sheet)
            for i, c in enumerate(crops):
                sheet.paste(c, (i * (tw + 2), 0))
                d.text((i * (tw + 2) + 3, 3), str(frames[i]), fill=(255, 255, 0))
            sheet.save(outfile)
            print("sheet", outfile, sheet.size)
        elif mode == "probe":
            for a in sys.argv[3:]:
                page.evaluate(f"window.renderFrame({int(a)})")
                rep = page.evaluate("window.RENDERER.scene.report ? window.RENDERER.scene.report() : null")
                print(a, json.dumps(rep))
        flush_logs(logs)
        browser.close()
    print(f"done in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
