"""Check that the vehicles kit runs on every set (scenes/_veh-palette-check.js: a sedan with lights and a
jeep with dust). Prints, per set, the palette keys the kit reads that the set lacks (now filled by
VK.palOf) and any engine or page error.  usage: python -I scripts/veh_palette_check.py [set ...]"""
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
KEYS = "['amb','upper','low','sunG','rim','veil','glow','horizon','horizonSun','smokeSun']"
sets = sys.argv[1:] or sorted(p.parent.name for p in (ROOT / "sets").glob("*/set.js") if not p.parent.name.startswith("_"))
with sync_playwright() as p:
    for s in sets:
        b = p.chromium.launch(headless=True, args=ARGS)
        try:
            pg = b.new_page(viewport={"width": 1280, "height": 720})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto((ROOT / "index.html").as_uri() + "?scene=_veh-palette-check&set=" + s)
            pg.wait_for_function("window.renderFrame !== undefined", timeout=120000)
            err = pg.evaluate("window.ENGINE_ERROR")
            if err:
                print(f"{s:18s} ENGINE ERROR {err.splitlines()[0][:160]}")
                continue
            try:
                for f in (12, 30):
                    pg.evaluate(f"window.renderFrame({f})")
            except Exception as e:   # noqa: BLE001
                print(f"{s:18s} RENDER ERROR {str(e).splitlines()[0][:200]}")
                continue
            miss = pg.evaluate(f"(() => {{ const st = RENDERER.scene.frame(30 / 24, RENDERER.cam); return {KEYS}.filter((k) => !st.pal[k]); }})()")
            print(f"{s:18s} rendered; palette lacks {miss or 'nothing'}; page errors: {errs[:1] or 'none'}")
        finally:
            b.close()
