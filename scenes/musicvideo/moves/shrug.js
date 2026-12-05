/* scenes/musicvideo/moves/shrug.js [FIGURE move, Codex, 2026-12-04]: I DON'T KNOW.
   Shoulders hike ON beat 1; symmetric low elbows open the forearms forward and 45 degrees out.
   Hands stay at the waist. Hold with breathing,
   release, then anticipate the next shrug. opts: seed, t (held breathing in seconds). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const upperDir = [0, -1, 0];
  const restDir = V.norm([0.05, -0.137, 0.025]), openDir = V.norm([0.104, -0.012, 0.104]);
  F.define('shrug', {
    about: 'shoulders up and open hands out, a tilted head says I do not know',
    beats: 4, accent: [0], hold: [0.1, 0.45], views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 1401);
      const end = o.seed === undefined ? 0.72 : 0.715 + 0.01 * U.hash(o.seed, 1402);
      const k = u < 0.45 ? 1 : u < end ? 1 - U.smooth(U.seg(u, 0.45, end)) : U.smooth(U.seg(u, 0.84, 1));
      const life = Math.sin(TAU * (o.t === undefined ? u : o.t * 0.6));
      const p = F.stand({ dip: 0.008 + 0.006 * k });
      p.shrug = k; p.spine.lean = -0.045 * k;
      p.head.tilt = 0.23 * a * k; p.head.nod = (0.04 + 0.025 * life) * k;
      p.breath = 0.3 + k * (0.15 + 0.07 * life);
      p.root.y += 0.003 * U.pulse(u, 0, 0.08);
      const R = F.solve(p), foreDir = V.norm(V.lerp(restDir, openDir, k));
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        const upper = V.mul([upperDir[0], upperDir[1], side * upperDir[2]], F.BONES.upper);
        const fore = V.mul([foreDir[0], foreDir[1], side * foreDir[2]], F.BONES.fore);
        p[key].from = 'floor'; p[key].ik = V.add(R[key].sh, V.add(upper, fore));
        p[key].elbow = upper; p[key].hand = 'open';
      }
      return p;
    },
  });
})();
