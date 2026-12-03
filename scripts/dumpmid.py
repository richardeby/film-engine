import base64, pathlib, site, sys
sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
    pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_function("window.renderFrame !== undefined")
    url = pg.evaluate("(f) => { window.renderFrame(f); return window.RENDERER.layers.mid.canvas.toDataURL('image/png'); }", int(sys.argv[1]))
    out = ROOT / "review" / f"mid-{sys.argv[1]}.png"
    out.write_bytes(base64.b64decode(url.split(',')[1]))
    print(out)
    b.close()
