/* scenes/musicvideo/moves/armwave.js [FIGURE move, Codex, 2026-12-04]: A TRAVELLING ARM WAVE.
   Four beats: left hand launches on beat 1; elbow, shoulder and chest pass the crest to the right hand
   on beat 3, then back. High elbow crests, folding forearms and raised wrist targets are staggered;
   shoulder hikes and a chest shift carry the wave across. Read from front or three-quarter.
   opts: seed (small wave amplitude and intermediate-joint timing variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('armwave', {
    about: 'a wave passes from left hand through the chest to right hand and back',
    beats: 4, accent: [0, 0.5], views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 401);
      const lag = o.seed === undefined ? 0 : (U.hash(o.seed, 402) - 0.5) * 0.008;
      const crest = (t) => U.pulse(u, t + lag, 0.12) + U.pulse(u, 1 - t + lag, 0.12);
      const elL = crest(0.1), shL = crest(0.18), chest = crest(0.25);
      const shR = crest(0.32), elR = crest(0.4);
      const foldL = crest(0.045), foldR = crest(0.455);
      const handL = U.pulse(u, 0, 0.09), handR = U.pulse(u, 0.5, 0.09);
      const p = F.stand({ width: 0.08, dip: 0.008 + 0.012 * U.dip(u, 4) });
      p.spine.side = 0.19 * a * (shL - shR);
      p.spine.twist = 0.055 * a * (elL - elR); p.hips.yaw = -0.025 * (elL - elR);
      p.spine.lean = 0.035 * a * chest; p.spine.bend = -0.12 * a * chest;
      p.shrug = 0.65 * a * (shL + shR); p.breath = 0.3 + 0.3 * chest;
      p.head.tilt = 0.075 * a * (shL - shR); p.head.nod = 0.035 + 0.035 * chest;
      // Shorten the reach for the fold; the upward pole then carries the elbow above its shoulder.
      // Hand targets remain well outside the head throughout the return wave.
      p.armL.ik = [-0.025, -0.03 + a * (0.03 * elL + 0.14 * handL), -0.38 + 0.012 * foldL + 0.022 * handL];
      p.armR.ik = [-0.025, -0.03 + a * (0.03 * elR + 0.14 * handR), 0.38 - 0.012 * foldR - 0.022 * handR];
      p.armL.elbow = [-0.55, -0.5 + 2 * a * elL + 0.7 * foldL, -0.2];
      p.armR.elbow = [-0.55, -0.5 + 2 * a * elR + 0.7 * foldR, 0.2];
      p.armL.hand = p.armR.hand = 'open';
      return p;
    },
  });
})();
