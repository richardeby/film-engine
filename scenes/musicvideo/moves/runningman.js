/* scenes/musicvideo/moves/runningman.js [FIGURE move, Codex, 2026-12-04]: Two-beat running man.
   Each foot hops back, rests, then lifts its knee and lands forward; no floor slides. opts: seed (arm size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  function foot(t, s) {
    if (t < .09) return [.095, F.ANKLE, s * .075];
    if (t < .46) { const w = (t - .09) / .37;
      return [U.lerp(.095, -.095, U.smooth(U.seg(w, .16, .84))), F.ANKLE + .07 * Math.sin(Math.PI * w) ** 2, s * .075]; }
    if (t < .55) return [-.095, F.ANKLE, s * .075];
    const w = (t - .55) / .45, lift = Math.sin(Math.PI * w) ** 2;
    return [U.lerp(-.095, .095, U.smooth(U.seg(w, .16, .84))) + .11 * lift, F.ANKLE + .2 * lift, s * .075];
  }
  F.define('runningman', {
    about: 'alternating high knees and short backward hops with driving runner arms',
    beats: 2, accent: [0, .5], hold: null, travel: 0, views: ['side', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1805), c = Math.cos(T * u);
      const p = F.stand({toe: 0, dip: .028 + .014 * U.dip(u, 2)});
      p.root.y += .022 * (1 - U.dip(u, 2));
      p.legR.ik = foot(u, 1); p.legL.ik = foot(U.fract(u + .5), -1);
      p.root.z = .018 * c; p.spine.lean = .09; p.spine.twist = .1 * c;
      p.head.nod = .08 + .07 * U.dip(u - .025, 2);
      for (const [side, s] of [['R', 1], ['L', -1]]) Object.assign(p['arm' + side], {
        swing: -.25 + s * .57 * a * Math.sin(T * u), spread: .13, bend: 1.05, hand: 'fist'});
      p.breath = .5; return p;
    }
  });
})();
