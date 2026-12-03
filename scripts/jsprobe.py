"""Evaluate a JS expression in a scene after init: python -I jsprobe.py <scene> "<js expression>" """
import json, pathlib, site, sys
sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page(viewport={"width": 1280, "height": 720})
    logs = []
    pg.on("console", lambda m: logs.append(m.text)); pg.on("pageerror", lambda e: logs.append(str(e)))
    pg.goto((ROOT / "index.html").as_uri() + "?scene=" + sys.argv[1])
    pg.wait_for_function("window.renderFrame !== undefined", timeout=120000)
    print("ERR", pg.evaluate("window.ENGINE_ERROR"))
    print(json.dumps(pg.evaluate(sys.argv[2]), indent=None)[:6000])
    for l in logs: print("LOG", l)
    b.close()
