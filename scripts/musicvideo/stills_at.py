"""Grab frames of a music video at given film times.

usage (always python -I; from any folder):
  python -I scripts/musicvideo/stills_at.py 15.3 52.3 178                  -> out/stills-<stamp>/ in the repo
  python -I scripts/musicvideo/stills_at.py --out DIR --debug 52.26 53.4    --debug adds the timing readout
  python -I scripts/musicvideo/stills_at.py --scene "musicvideo-test&id=axon" 52.26
                                                                           one scene alone: times are still film seconds
  python -I scripts/musicvideo/stills_at.py --sheet 3.5 15.3 52.3 ...      also writes sheet.png (all of them, captioned)
options:
  --video DIR    the video's folder, relative to the repo (default examples/action-potential)
  --scene NAME   the scene to draw (default musicvideo, the whole film)
  --out DIR      where the PNGs go

Each time t is drawn at frame round(t * 24) (the frame the viewer sees then): a full-size PNG t0052.26.png plus a
475 px wide copy (the phone check), named by the time asked for.
"""
import io
import pathlib
import sys
import time

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))      # -I leaves the script's folder off sys.path
import mv_page  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

FPS = mv_page.FPS


def main():
    args = sys.argv[1:]
    opts = {"--out": None, "--scene": "musicvideo", "--video": None}
    flags = set()
    times = []
    i = 0
    while i < len(args):
        a = args[i]
        if a in opts:
            if i + 1 >= len(args):
                sys.exit(f"{a} needs a value")
            opts[a] = args[i + 1]
            i += 2
            continue
        if a.startswith("--"):
            flags.add(a)
            i += 1
            continue
        try:
            times.append(float(a))
        except ValueError:
            sys.exit(f"not a time in seconds: {a}\n\n{__doc__}")
        i += 1
    if not times:
        sys.exit(__doc__)
    video = mv_page.video_dir(opts["--video"])
    out = pathlib.Path(opts["--out"]) if opts["--out"] else mv_page.ROOT / "out" / ("stills-" + time.strftime("%Y%m%d-%H%M%S"))
    out.mkdir(parents=True, exist_ok=True)
    scene = mv_page.scene_query(opts["--scene"], video) + ("&debug=1" if "--debug" in flags else "")
    mv_page.explain_sync()
    from playwright.sync_api import sync_playwright
    logs, shots = [], []
    with sync_playwright() as p:
        browser, page = mv_page.open_page(p, scene, logs)
        try:
            start = mv_page.test_from(page)
            total = page.evaluate("window.FRAMES")
            for t in times:
                n = int(round((t - start) * FPS))
                if n < 0 or n >= total:
                    print(f"  {t:.2f} s is outside the scene (frames 0..{total - 1} from {start:.2f} s): skipped")
                    continue
                im = Image.open(io.BytesIO(mv_page.grab_png(page, n))).convert("RGB")
                name = f"t{t:07.2f}"
                im.save(out / f"{name}.png")
                im.resize((475, round(720 * 475 / 1280)), Image.LANCZOS).save(out / f"{name}-475.png")
                info = page.evaluate(f"(() => {{ const s = window.AP.shotAt({(n / FPS) + start}); return s.scene + (s.opts && s.opts.v ? ' v:' + s.opts.v : ''); }})()")
                shots.append((t, name, info, im))
                print(f"  {t:8.2f} s  frame {n + int(round(start * FPS))}  {info}")
        finally:
            browser.close()
    if "--sheet" in flags and shots:
        cols = 3 if len(shots) > 4 else 2
        w, h = 640, 360
        rows = (len(shots) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * w + (cols - 1) * 4, rows * (h + 22) + (rows - 1) * 4), (16, 16, 16))
        d = ImageDraw.Draw(sheet)
        for k, (t, name, info, im) in enumerate(shots):
            x, y = (k % cols) * (w + 4), (k // cols) * (h + 26)
            d.text((x + 4, y + 4), f"{t:.2f} s  {info}", fill=(255, 230, 120))
            sheet.paste(im.resize((w, h), Image.LANCZOS), (x, y + 22))
        sheet.save(out / "sheet.png")
        print(f"  sheet: {out / 'sheet.png'}")
    for line in mv_page.page_errors(logs):
        print("  " + line)
    print(f"stills in {out}")


if __name__ == "__main__":
    main()
