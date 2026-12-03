"""[explain-lab] catalog/explain-sheet.png: the proof's key frames, labelled (and a 475 px wide copy of each tile's
row for a phone check: catalog/explain-sheet-475.png shows four tiles at phone width).

usage: python -I scripts/explain_sheet.py [scene]      (default explain-neuro-intro)
Each key frame is a named beat of the scene (a word of the narration) plus an offset, so the sheet follows the timing.
"""
import base64
import importlib.util
import io
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
scene = sys.argv[1] if len(sys.argv) > 1 else "explain-neuro-intro"
KEYS = [
    ("elec", 1.0, "s01  electrical signals in the brain"),
    ("count1", -0.3, "s02  about 86 billion neurons"),
    ("remember", 0.8, "s02  networks light up: think, see, remember"),
    ("reg0", 1.25, "s03  different regions (lobes swell in turn)"),
    ("plans", 0.8, "s03  prefrontal cortex, behind the forehead"),
    ("weighs", 0.8, "s03  orbitofrontal cortex, above the eyes"),
    ("sight", 0.3, "s04  occipital lobe: eye signals to sight"),
    ("danger", 0.6, "s04  x-ray: hippocampus and amygdala"),
    ("enough", 0.9, "s05  dendrites gather inputs to threshold"),
    ("gap", 1.2, "s06  saltatory conduction, node to node"),
    ("theEnd", 0.45, "s07  the impulse reaches the axon terminals"),
    ("picks", 0.6, "s07  synapse: transmitters cross, receptors open"),
]


def main():
    s = importlib.util.spec_from_file_location("explain_sync", ROOT / "scripts" / "explain_sync.py")
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); m.sync()
    tiles = []
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 1280, "height": 720})
        pg.goto((ROOT / "index.html").as_uri() + "?scene=" + scene, timeout=180000)
        pg.wait_for_function("window.renderFrame !== undefined", timeout=180000)
        beats, fps, total = pg.evaluate("window.RENDERER.scene.beats"), pg.evaluate("window.RENDERER.scene.fps"), pg.evaluate("window.FRAMES")
        for name, off, cap in KEYS:
            f = max(0, min(total - 1, round((beats[name] + off) * fps)))
            pg.evaluate(f"window.renderFrame({f})")
            url = pg.evaluate("window.grabFrame()")
            tiles.append((Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB"), f, cap))
        b.close()
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/bahnschrift.ttf", 26)
    except OSError:
        font = ImageFont.load_default()
    tw, th, cap_h, cols = 640, 360, 40, 4
    rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw + (cols - 1) * 6, rows * (th + cap_h) + (rows - 1) * 6), (12, 16, 40))
    d = ImageDraw.Draw(sheet)
    for i, (im, f, cap) in enumerate(tiles):
        x, y = (i % cols) * (tw + 6), (i // cols) * (th + cap_h + 6)
        sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
        d.text((x + 10, y + th + 6), f"{i + 1}. {cap}  (f{f})", fill=(238, 243, 255), font=font)
    out = ROOT / "catalog" / "explain-sheet.png"
    sheet.save(out)
    # the phone check: four tiles at 475 px wide, as a phone shows the film
    picks = [2, 4, 7, 11]
    ph = Image.new("RGB", (475 * 2 + 6, 267 * 2 + 6), (12, 16, 40))
    for j, k in enumerate(picks):
        ph.paste(tiles[k][0].resize((475, 267), Image.LANCZOS), ((j % 2) * 481, (j // 2) * 273))
    ph.save(ROOT / "catalog" / "explain-sheet-475.png")
    print("sheet", out, sheet.size)


if __name__ == "__main__":
    main()
