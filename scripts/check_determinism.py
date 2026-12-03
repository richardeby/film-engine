"""Determinism check: frame N must be the same image whatever was rendered before it,
and in a fresh browser.  usage: python -I check_determinism.py <scene> <frame>"""
import base64
import io
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
scene, f = sys.argv[1], int(sys.argv[2])


def grab(page, n):
    page.evaluate(f"window.renderFrame({n})")
    url = page.evaluate("window.grabFrame()")
    return np.asarray(Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB"), dtype=np.int16)


shots = []
with sync_playwright() as p:
    for order in ([f], [f + 40, 3, f], [f - 1, f]):
        b = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 1280, "height": 720})
        # [port-back 4] page-load limit 180 s (Playwright's default 30 s for goto failed with little free memory)
        pg.goto((ROOT / "index.html").as_uri() + "?scene=" + scene, timeout=180000)
        pg.wait_for_function("window.renderFrame !== undefined", timeout=180000)
        for n in order:
            img = grab(pg, n)
        shots.append(img)
        b.close()
for i in range(1, len(shots)):
    d = np.abs(shots[i] - shots[0])
    print(f"order {i}: max abs diff {int(d.max())}, pixels differing {int((d.max(axis=2) > 0).sum())}")
