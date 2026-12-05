"""Check FIGURE's moves numerically, in the real page (Claude, 2026-12-04). FIGURE.md explains the contract.

usage (always python -I; from any folder):
  python -I tools/check_moves.py                 every registered move
  python -I tools/check_moves.py clap walk       just these

For each move it samples two cycles (192 samples a cycle) through FIGURE.check and prints:
  slide    the most a grounded foot slid between samples (units; the figure is 1 tall). Must be < 0.003
  miss     the most an IK target was out of the limb's reach. Must be < 0.002
  kneeB    samples where a knee bent backward. Must be 0
  elbW     samples where an elbow bent the wrong way (set the arm's `elbow` hint). Should be 0
  below    the deepest a sole went under the floor. Must be < 0.004
  loop     the jump from the end of a cycle to the start of the next (travel included). Must be < 0.02
  pop      the biggest sudden change of a joint's speed between samples (units/sample). Snaps on purpose (a clap,
           a strike, a startle) show here too; anything above ~0.02 that isn't one is a bug
  ms       the cost of FIGURE.draw for one figure (median of 20 draws, side view at 360 px)
It exits 1 if any move fails a "must". The reel (scenes/musicvideo-moves.js) loads every move file, so this also
proves the files load without errors.
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "scripts" / "musicvideo"))
import mv_page as ap_page  # noqa: E402

JS = """(names) => {
  const F = window.FIGURE, out = [];
  const J = [(R) => R.pelvis, (R) => R.head, (R) => R.armL.hand, (R) => R.armR.hand, (R) => R.armL.el, (R) => R.armR.el,
             (R) => R.legL.knee, (R) => R.legR.knee, (R) => R.legL.toe, (R) => R.legR.toe];
  const c = document.createElement('canvas'); c.width = 1280; c.height = 720;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  for (const n of (names.length ? names : F.list().filter((m) => !F.moves[m].pair))) {
    const r = F.check(n, { samples: 192, cycles: 2 });
    const S = []; for (let i = 0; i <= 384; i++) S.push(F.solve(F.pose(n, i / 192)));
    let pop = 0;
    for (const f of J) for (let i = 1; i < S.length - 1; i++) {
      const a = f(S[i - 1]), b = f(S[i]), d = f(S[i + 1]);
      pop = Math.max(pop, Math.hypot(a[0] - 2 * b[0] + d[0], a[1] - 2 * b[1] + d[1], a[2] - 2 * b[2] + d[2]));
    }
    const ms = [];
    for (let k = 0; k < 20; k++) { const p = F.pose(n, k / 20), t0 = performance.now(); F.draw(ctx, p, 'lifter', { x: 640, y: 600, h: 360 }); ms.push(performance.now() - t0); }
    ms.sort((a, b) => a - b);
    out.push(Object.assign(r, { pop, ms: ms[10] }));
  }
  return JSON.stringify(out);
}"""


def main():
    names = sys.argv[1:]
    ap_page.explain_sync()
    from playwright.sync_api import sync_playwright
    logs = []
    with sync_playwright() as p:
        b, pg = ap_page.open_page(p, "musicvideo-moves" + ("&move=" + names[0] if len(names) == 1 else ""), logs)
        res = json.loads(pg.evaluate(JS, names))
        b.close()
    bad = 0
    print(f"{'move':12} {'ok':5} {'slide':>7} {'miss':>7} {'kneeB':>5} {'elbW':>5} {'below':>7} {'loop':>7} {'pop':>7} {'ms':>6}  notes")
    for r in res:
        bad += not r["ok"]
        print(f"{r['name']:12} {str(r['ok']):5} {r['slide']:7.4f} {r['miss']:7.4f} {r['kneeBack']:5d} {r['elbowFwd']:5d} "
              f"{r['below']:7.4f} {r['loop']:7.4f} {r['pop']:7.4f} {r['ms']:6.2f}  {'; '.join(r['notes'])}")
    for line in ap_page.page_errors(logs):
        print("  " + line)
    print("ALL MOVES PASS" if not bad else f"{bad} move(s) fail: see the notes")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
