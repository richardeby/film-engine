/* scenes/musicvideo/moves/angry.js [FIGURE move, Codex, 2026-12-04]: ANGRY.
   Lift the right foot before the seam and stomp in place ON 1; shake a fist low at the chest ON 3.
   Eased lift, short eased landing, shoulders forward and up; held tension uses opts.t. opts: seed, t. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('angry', {
    about: 'a planted stomp, clenched fists, hunched shoulders and a tense fist shake',
    beats: 4, accent: [0, 0.5], hold: [0.08, 0.38], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3801);
      const t = o.t === undefined ? u : o.t;
      const foot = u < 0.76 ? 0 : u < 0.92 ? U.smooth(U.seg(u, 0.76, 0.92)) : 1 - U.smooth(U.seg(u, 0.92, 1));
      const impact = U.pulse(u, 0.025, 0.065), shake = U.pulse(u, 0.5, 0.16 * a);
      const tr = 0.002 * Math.sin(TAU * 11 * t);
      const p = F.stand({ width: 0.085, toe: 0, dip: 0.013 + 0.025 * impact });
      p.legR.ik[1] += 0.1 * foot; p.legR.ik[0] += 0.035 * foot;
      p.root.z = -0.023 * foot; p.spine.lean = 0.08; p.spine.bend = 0.11;
      p.shrug = 0.65 + tr * 12; p.breath = 0.48 + 0.09 * Math.sin(TAU * 3 * t);
      p.head.nod = 0.32 * a + 0.07 * impact; p.head.turn = -0.1 * shake;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        const q = side > 0 ? shake : 0;
        // Keep the entire shake below the chin in both views, including the knuckle radius.
        p[key].ik = [0.055 + 0.105 * q + tr, -0.265 + 0.135 * q + 0.012 * q * Math.sin(TAU * 12 * u), side * (0.16 + 0.04 * q)];
        p[key].elbow = [-0.4, -0.8, side]; p[key].hand = 'fist';
      }
      return p;
    },
  });
})();
