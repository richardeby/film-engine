/* scenes/musicvideo/moves/startle.js [FIGURE move, Codex, 2026-12-04]: STARTLE JUMP.
   Hop up and back ON 1, land still, freeze for a beat, then take two steps home.
   Horizontal travel is confined to the middle of each airborne arc. opts: seed, t. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const arc = (a, b, w, z, h) => [U.lerp(a, b, U.smooth(U.seg(w, 0.2, 0.8))), F.ANKLE + h * Math.pow(Math.sin(Math.PI * w), 2), z];
  F.define('startle', {
    about: 'a startled hop back, palms out, a frozen beat, then two steps home',
    beats: 4, accent: [0], hold: [0.2, 0.45], views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3201);
      const t = o.t === undefined ? u : o.t;
      const k = u < 0.45 ? 1 : u < 0.82 ? 1 - U.smooth(U.seg(u, 0.45, 0.82)) : U.smooth(U.seg(u, 0.99 - 0.1 * a, 0.99));
      const v = u < 0.12 ? (u + 0.1) / 0.22 : u > 0.9 ? (u - 0.9) / 0.22 : -1;
      const airborne = v >= 0, lift = airborne ? 0.065 * Math.pow(Math.sin(Math.PI * v), 2) : 0;
      const p = F.stand({ toe: 0, dip: 0.009 + 0.028 * U.pulse(u, 0.145, 0.055) + 0.02 * U.pulse(u, 0.87, 0.04) });
      p.root.x = airborne ? -0.09 * U.smooth(v) : -0.09 * (1 - U.smooth(U.seg(u, 0.46, 0.8)));
      p.root.y += lift; p.root.z = -0.012 * U.bump(u, 0.52, 0.1) + 0.012 * U.bump(u, 0.69, 0.1);
      p.legR.ik = airborne ? arc(0, -0.09, v, 0.075, 0.065) : u < 0.46 ? [-0.09, F.ANKLE, 0.075] : u < 0.62 ? arc(-0.09, 0, (u - 0.46) / 0.16, 0.075, 0.055) : [0, F.ANKLE, 0.075];
      p.legL.ik = airborne ? arc(0, -0.09, v, -0.075, 0.065) : u < 0.64 ? [-0.09, F.ANKLE, -0.075] : u < 0.8 ? arc(-0.09, 0, (u - 0.64) / 0.16, -0.075, 0.055) : [0, F.ANKLE, -0.075];
      p.spine.lean = -0.17 * a * k; p.spine.bend = -0.025 * k;
      p.head.nod = -0.26 * k; p.shrug = 0.85 * k;
      p.breath = 0.35 + k * (0.13 + 0.07 * Math.sin(TAU * 2 * t));
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].ik = [0.06 + 0.045 * k, -0.275 + 0.22 * k + 0.002 * k * Math.sin(TAU * 7 * t), side * (0.12 + 0.14 * k)];
        p[key].elbow = [-0.4, -1, side]; p[key].hand = 'open'; p[key].fingers = [0, 1, 0];
      }
      return p;
    },
  });
})();
