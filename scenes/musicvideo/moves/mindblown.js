/* scenes/musicvideo/moves/mindblown.js [FIGURE move, Codex, 2026-12-04]: Temples, burst, hold, settle.
   Four beats: hands burst wide and a small backward hop lands on 2; step home softly.
   opts: seed (small head response variation). Clamp inside hold to keep the astonished pose. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const arc = (a, b, w, side, lift) => [U.lerp(a, b, U.smooth(w)), F.ANKLE + lift * Math.sin(Math.PI * w) ** 2, side * 0.075];
  F.define('mindblown', {
    about: 'touch the temples, burst both palms wide with a backward hop, then settle',
    beats: 4, accent: [0.25], hold: [0.30, 0.53], travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 3708);
      const burst = U.smooth(U.seg(u, 0.10, 0.25)) * (1 - U.smooth(U.seg(u, 0.53, 0.77)));
      const temple = 1 - U.smooth(U.seg(u, 0.10, 0.25)) + U.smooth(U.seg(u, 0.83, 1));
      const p = F.stand({toe: 0, dip: 0.015});
      let lift = 0;
      for (const [key, side, start, end] of [['legL', -1, 0.57, 0.73], ['legR', 1, 0.75, 0.91]]) {
        p[key].ik = u < 0.10 ? [0, F.ANKLE, side * 0.075] : u < 0.25 ? arc(0, -0.07, (u - 0.10) / 0.15, side, 0.045) :
          u < start ? [-0.07, F.ANKLE, side * 0.075] : u < end ? arc(-0.07, 0, (u - start) / (end - start), side, 0.04) : [0, F.ANKLE, side * 0.075];
      }
      if (u > 0.10 && u < 0.25) lift = Math.sin(Math.PI * (u - 0.10) / 0.15) ** 2;
      p.root.x = (p.legL.ik[0] + p.legR.ik[0]) * 0.5;
      p.root.y += 0.04 * lift - 0.012 * U.pulse(u, 0.09, 0.06) - 0.01 * U.pulse(u, 0.25, 0.045);
      p.spine.lean = -0.065 * burst; p.head.nod = -0.24 * a * burst + 0.025 * temple;
      p.breath = 0.4 + 0.2 * burst;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        // Carry the wrist forward around the shoulder on the way up and down, avoiding an IK pole flip.
        p[key].ik = [0.035 - 0.06 * temple - 0.05 * burst + 0.10 * Math.sin(Math.PI * (temple + burst)), -0.26 + 0.355 * temple + 0.415 * burst,
          side * (0.125 + 0.03 * temple + 0.17 * burst)];
        p[key].elbow = [-0.45, -0.75, side * 1.3]; p[key].hand = 'open';
        p[key].fingers = [0, 1 - temple, -side * temple];
      }
      return p;
    },
  });
})();
