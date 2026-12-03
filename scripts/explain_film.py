"""[explain-lab] Tools for an explain film (a scene with explain: true).

usage (always with python -I):
  explain_film.py info   <scene>                       timeline source, spans, beats (seconds and frames)
  explain_film.py cues   <scene> <film>                write explain/<film>/cues.json from the scene's cue list
  explain_film.py beats  <scene> <outdir> beat1 beat2 ... [+0.4]
                                                       stills at named beats (optionally offset by +/-s), full + 475 px
  explain_film.py times  <scene> <outdir> t1 t2 ...    stills at times in seconds
The film data (script.json + timing.json) is synced into explain/_films.js first, as render.py does.
"""
import base64
import importlib.util
import io
import json
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]


def sync():
    s = importlib.util.spec_from_file_location("explain_sync", ROOT / "scripts" / "explain_sync.py")
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); m.sync()


def page_for(p, scene):
    b = p.chromium.launch(headless=True, args=ARGS)
    pg = b.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
    logs = []
    pg.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
    pg.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
    pg.goto((ROOT / "index.html").as_uri() + "?scene=" + scene, timeout=180000)
    pg.wait_for_function("window.renderFrame !== undefined", timeout=180000)
    err = pg.evaluate("window.ENGINE_ERROR")
    if err:
        print("ENGINE ERROR:\n" + err[:4000]); [print(x) for x in logs]; b.close(); sys.exit(1)
    return b, pg, logs


def still(pg, f, out, name):
    pg.evaluate(f"window.renderFrame({f})")
    url = pg.evaluate("window.grabFrame()")
    im = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")
    im.save(out / f"{name}.png")
    im.resize((475, round(720 * 475 / 1280)), Image.LANCZOS).save(out / f"{name}-475.png")


def main():
    mode, scene = sys.argv[1], sys.argv[2]
    sync()
    with sync_playwright() as p:
        b, pg, logs = page_for(p, scene)
        fps = pg.evaluate("window.RENDERER.scene.fps")
        if mode == "info":
            info = pg.evaluate("window.RENDERER.scene.info()")
            beats = pg.evaluate("window.RENDERER.scene.beats")
            print(json.dumps(info, indent=1))
            print("frames", pg.evaluate("window.FRAMES"))
            for k, v in beats.items():
                if isinstance(v, (int, float)):
                    print(f"  {k:10s} {v:7.2f}s  f{round(v * fps):04d}")
        elif mode == "cues":
            film = sys.argv[3]
            cues = pg.evaluate("window.RENDERER.scene.cues()")
            out = ROOT / "explain" / film / "cues.json"
            out.write_text("[\n" + ",\n".join("  " + json.dumps(c) for c in cues) + "\n]\n", encoding="utf-8", newline="\n")
            print(f"{len(cues)} cues -> {out}")
        elif mode in ("beats", "times"):
            out = pathlib.Path(sys.argv[3]); out.mkdir(parents=True, exist_ok=True)
            beats = pg.evaluate("window.RENDERER.scene.beats") if mode == "beats" else {}
            total = pg.evaluate("window.FRAMES")
            for a in sys.argv[4:]:
                if mode == "beats":
                    name, off = (a.split("+") + ["0"])[:2] if "+" in a else (a.split("-")[0], "-" + a.split("-")[1]) if "-" in a else (a, "0")
                    v = beats[name]
                    t = (v[0] if isinstance(v, list) else v) + float(off)
                    label = a.replace("+", "p").replace("-", "m")
                else:
                    t = float(a); label = f"t{t:06.2f}"
                f = max(0, min(total - 1, round(t * fps)))
                still(pg, f, out, f"{scene}-{label}-f{f:04d}")
                print(f"{a}: t={t:.2f}s frame {f}")
        for line in logs:
            if "error" in line.lower() or "warn" in line.lower():
                print(line)
        b.close()


if __name__ == "__main__":
    main()
