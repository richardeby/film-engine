"""Print when each performance segment of an actor starts, and the speed profile, for placing filmstrips.
usage: python -I segtimes.py <scene> <actor>"""
import pathlib
import site
import sys
sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
ROOT = pathlib.Path(__file__).resolve().parent.parent
scene, name = sys.argv[1], sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page()
    pg.goto((ROOT / "index.html").as_uri() + "?scene=" + scene)
    pg.wait_for_function("window.renderFrame !== undefined", timeout=120000)
    r = pg.evaluate("""(n) => { const A = window.RENDERER.scene.W.get(n);
      const segs = A.segs.map((s) => ({ type: s.o && s.o.type || s.kind || '?', tb: s.tb !== undefined ? s.tb : s.t0, end: s.end }));
      const v = []; for (let f = 0; f < A.frames.length; f += 6) { const S = A.frames[f], P = A.frames[Math.max(0, f - 1)]; v.push([f, (Math.hypot(S.root.x - P.root.x, S.root.z - P.root.z) * 24).toFixed(1)]); }
      return { segs, v, jumps: (A.jumps || []).map((j) => [j.tt, j.tl]) }; }""", name)
    b.close()
for s in r["segs"]:
    print("seg %-6s begins %6.2fs (frame %5.1f)  end %s" % (s["type"], s["tb"] or 0, (s["tb"] or 0) * 24, s["end"]))
print("speed by frame:", " ".join(f"{f}:{v}" for f, v in r["v"]))
print("jumps (tt, tl):", r["jumps"])
