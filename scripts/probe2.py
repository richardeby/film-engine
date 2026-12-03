import pathlib, site, sys
sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
JS = """(pts) => {
  window.renderFrame(479);
  const R = window.RENDERER, out = {};
  const gl = document.getElementById('view').getContext('webgl2');
  const px = new Uint8Array(4);
  for (const [x, y] of pts) {
    const nd = R.layers.mid.canvas.getContext('2d').getImageData(x, y, 1, 1).data;
    gl.readPixels(x, 720 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    out[x + ',' + y] = {near: Array.from(nd), final: Array.from(px)};
  }
  return out;
}"""
with sync_playwright() as p:
    b = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
    pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_function("window.renderFrame !== undefined")
    for k, v in pg.evaluate(JS, [[900,250],[920,250],[940,250],[960,250],[1020,250],[1040,250],[1060,250],[960,160],[960,120]]).items(): print(k, v)
    b.close()
