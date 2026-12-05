/* scenes/musicvideo/moves/talkhands.js [FIGURE move, Codex, 2026-12-04]: EXPLAINING.
   A four-beat explanation: spread open, hold an imaginary ball, chop with the right hand,
   offer with the left. Elbows stay near the sides, hands mostly slope down and forward.
   opts: seed (spread, arm timing and body follow-through). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  // Each arm stores upper-arm and forearm directions. Z is outward for that arm.
  // Normalize after interpolation: every target remains exactly within arm reach.
  const OPEN = [0.05, -0.94, 0.34, 0.58, -0.26, 0.77];
  const BALL = [0.45, -0.89, 0.08, 0.9, -0.15, -0.4];
  const REST = [0.05, -0.99, 0.12, 0.78, -0.3, -0.25];
  const LOW = [0.03, -0.99, 0.1, 0.45, -0.86, 0.18];
  const KEYS = [
    { u: 0, R: OPEN, L: OPEN },
    { u: 0.25, R: BALL, L: BALL },
    { u: 0.42, R: [0.45, -0.85, 0.2, 0.83, 0.12, 0.54], L: REST },
    { u: 0.5, R: [0.45, -0.87, 0.17, 0.7, -0.7, 0.14], L: REST },
    { u: 0.75, R: LOW, L: [0.42, -0.89, 0.15, 0.94, -0.28, 0.18] },
    { u: 1, R: OPEN, L: OPEN },
  ];
  F.define('talkhands', {
    about: 'spread open, gather a ball, chop with one hand, then offer with the other',
    beats: 4, accent: [0, 0.5], hold: null, views: ['3q', 'front'], travel: 0,
    pose(u, o) {
      const seed = o.seed === undefined ? 0 : o.seed;
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(seed, 1801);
      const phase = o.seed === undefined ? 0.06 : 0.04 + 0.04 * U.hash(seed, 1802);
      const chop = U.pulse(u, 0, 0.12) + 0.6 * U.pulse(u, 0.5, 0.12);
      const p = F.stand({ dip: 0.008 + 0.009 * a * chop });
      p.root.z = 0.018 * a * Math.sin(TAU * u); p.root.x = 0.007 * chop;
      p.spine.lean = 0.025 + 0.055 * chop; p.spine.side = -0.03 * Math.sin(TAU * u);
      p.spine.twist = 0.045 * Math.sin(TAU * (u - phase));
      p.head.nod = 0.025 + 0.17 * chop; p.head.turn = 0.07 * Math.sin(TAU * u);
      p.breath = 0.4 + 0.08 * Math.sin(TAU * 2 * u);
      let i = 0;
      while (i < KEYS.length - 2 && u > KEYS[i + 1].u) i++;
      const first = KEYS[i], last = KEYS[i + 1], w = U.seg(u, first.u, last.u);
      const R = F.solve(p);
      for (const [key, side, arm] of [['armL', -1, 'L'], ['armR', 1, 'R']]) {
        const timing = o.seed === undefined ? side * 0.04 : 0.08 * (2 * U.hash(seed, side + 1804) - 1);
        const e = U.smooth(w + timing * Math.sin(TAU * w) / TAU);
        const q = first[arm].map((x, j) => U.lerp(x, last[arm][j], e));
        const upper = V.mul(V.norm([q[0], q[1], side * q[2] * a]), F.BONES.upper);
        const fore = V.mul(V.norm([q[3], q[4], side * q[5] * a]), F.BONES.fore);
        p[key].from = 'floor'; p[key].ik = V.add(R[key].sh, V.rotY(V.add(upper, fore), R.yawC));
        p[key].elbow = upper; p[key].hand = 'open';
      }
      return p;
    },
  });
})();
