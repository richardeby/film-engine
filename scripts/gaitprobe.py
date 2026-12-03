"""Footfall diagram for an animal in a scene: which feet are planted, frame by frame.

usage: python -I gaitprobe.py <scene> <actor> [first_scene_frame last_scene_frame]

Prints one row per foot (LH RH LF RF): '#' planted, '.' in the air, plus the speed, the gait
coordinate (0 walk, 1 trot, 2 fast) per frame, the largest slide of a planted foot between
frames (must be 0) and the largest IK miss of a planted leg (a floating paw).
"""
import json
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]

JS = """([name, a, b]) => {
  const W = window.RENDERER.scene.W, A = W.get(name);
  const out = [];
  const n = A.frames.length;
  const lo = Math.max(0, a), hi = Math.min(n - 1, b);
  for (let f = lo; f <= hi; f++) {
    const S = A.frames[f]; if (!S) continue;
    const P = f > lo ? A.frames[f - 1] : null;
    let slide = 0, err = 0;
    S.legs.forEach((L, i) => {
      if (L.planted && P && P.legs[i].planted) slide = Math.max(slide, Math.hypot(L.G[0] - P.legs[i].G[0], L.G[2] - P.legs[i].G[2]));
      if (L.planted) err = Math.max(err, L.err);
    });
    const v = P ? Math.hypot(S.root.x - P.root.x, S.root.z - P.root.z) * 24 : 0;
    let ef = -1; S.legs.forEach((L, i) => { if (L.planted && L.err >= err - 1e-9 && err > 0.005) ef = i; });
    out.push({ f, p: S.legs.map((L) => (L.planted ? 1 : 0)), v, slide, err, ef, y: S.y, sit: S.c.sit, down: S.c.down });
  }
  return out;
}"""


def main():
    scene, name = sys.argv[1], sys.argv[2]
    a = int(sys.argv[3]) if len(sys.argv) > 3 else 0
    b = int(sys.argv[4]) if len(sys.argv) > 4 else 100000
    with sync_playwright() as p:
        br = p.chromium.launch(headless=True, args=ARGS)
        pg = br.new_page(viewport={"width": 1280, "height": 720})
        pg.goto((ROOT / "index.html").as_uri() + "?scene=" + scene)
        pg.wait_for_function("window.renderFrame !== undefined", timeout=120000)
        err = pg.evaluate("window.ENGINE_ERROR")
        if err:
            print(err[:3000])
            br.close()
            return
        rows = pg.evaluate(JS, [name, a, b])
        rep = pg.evaluate("window.RENDERER.scene.report()")
        br.close()
    labels = ["LH", "RH", "LF", "RF"]
    step = 60
    for k in range(0, len(rows), step):
        chunk = rows[k:k + step]
        print(f"scene frames {chunk[0]['f']}..{chunk[-1]['f']}")
        for i in range(4):
            print(f"  {labels[i]} " + "".join("#" if r["p"][i] else "." for r in chunk))
        print("  v  " + "".join(str(min(9, int(r["v"]))) for r in chunk))
        worst = max(chunk, key=lambda r: r["err"])
        bad = [r["f"] for r in chunk if r["err"] > 0.02]
        print("  slide max %.4f m   ik miss max %.3f m at frame %d foot %d   frames > 2 cm: %s" % (max(r["slide"] for r in chunk), worst["err"], worst["f"], worst["ef"], bad[:30]))
    print("report", json.dumps(rep))


if __name__ == "__main__":
    main()
