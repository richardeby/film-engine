/* scenes/musicvideo/moves/march.js [FIGURE move, Codex, 2026-12-04]: MARCH IN PLACE.
   Alternating high knees, the opposite bent arm driving forward, crisp beat landings.
   Fixed floor targets blend to a thigh-level FK pose with eased lift and landing. opts: seed.
   Fixed 2026-12-04 (Codex): FK blending dragged the sole near contact; add a small eased clearance only at lift and landing. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const high = (v, a) => v < 0.77 ? U.smooth(U.seg(v, 0.77 - 0.24 * a, 0.77)) :
    v < 1 - 0.16 * a ? 1 : 1 - U.smooth(U.seg(v, 1 - 0.16 * a, 1));
  F.define('march', {
    about: 'proud high knees on alternating beats with opposite bent arm swings',
    beats: 2, accent: [0, 0.5], hold: null, views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 4101);
      const r = high(u, a), l = high(U.fract(u + 0.5), a);
      const p = F.stand({toe: 0, dip: 0.008 + 0.007 * U.dip(u, 2)});
      p.root.z = 0.018 * (l - r); p.spine.lean = -0.025; p.spine.bend = -0.025;
      p.breath = 0.7; p.head.nod = -0.06 + 0.04 * U.dip(u, 2);
      p.spine.twist = 0.06 * (r - l);
      for (const [key, lift] of [['legR', r], ['legL', l]]) {
        p[key].ik[1] += .004*U.smooth(U.seg(lift,0,.02))*(1-U.smooth(U.seg(lift,.02,.08)));
        p[key].w = 1 - lift; p[key].swing = 1.5 * a; p[key].bend = 1.55; p[key].spread = 0.06;
      }
      const swing = Math.sin(TAU * u);
      p.armR.swing = -0.12 + 0.6 * a * swing; p.armL.swing = -0.12 - 0.6 * a * swing;
      p.armR.bend = 1.05; p.armL.bend = 1.05;
      p.armR.spread = p.armL.spread = 0.16; p.armR.hand = p.armL.hand = 'fist';
      return p;
    },
  });
})();
