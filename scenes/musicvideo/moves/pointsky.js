/* scenes/musicvideo/moves/pointsky.js [FIGURE move, Codex, 2026-12-04]: POINT TO THE SKY.
   Four beats: right arm arrives straight up on beat 1 and holds through beat 2; left takes over on
   beat 3 and holds through beat 4. Weight follows the pointing side and the head looks up.
   opts: seed (small weight/lift amplitude and anticipation duration variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('pointsky', {
    about: 'one hand points straight to the sky for two beats, then the other takes over',
    beats: 4, accent: [0, 0.5], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 901);
      const duration = o.seed === undefined ? 0.13 : 0.126 + 0.008 * U.hash(o.seed, 902);
      const right = u < 0.5 - duration ? 1 : u < 0.5 ? 1 - U.ease.sine((u - 0.5 + duration) / duration) :
        u < 1 - duration ? 0 : U.ease.sine((u - 1 + duration) / duration);
      const left = 1 - right, side = right - left;
      const lift = side * side, hit = U.dip(u, 2);
      const p = F.stand({ width: 0.085, dip: 0.008 + 0.025 * a * hit });
      p.root.z = 0.038 * a * side;
      p.hips.roll = -0.035 * side; p.hips.yaw = 0.04 * side;
      p.spine.twist = -0.075 * side; p.spine.side = 0.065 * side;
      p.spine.lean = -0.065 * lift; p.spine.bend = -0.045 * lift;
      p.breath = 0.45 + 0.3 * lift;
      p.shrug = 0.1 * U.pulse(U.fract(u * 2), 0.88, 0.1);
      p.head.nod = -0.4 * lift; p.head.turn = 0.2 * side; p.head.tilt = 0.06 * side;
      p.armR.swing = U.lerp(0.15, 3.08, right); p.armL.swing = U.lerp(0.15, 3.08, left);
      p.armR.bend = U.lerp(0.55, 0.035, right); p.armL.bend = U.lerp(0.55, 0.035, left);
      p.armR.spread = U.lerp(0.15, 0.19, right); p.armL.spread = U.lerp(0.15, 0.19, left);
      p.armR.hand = right > 0.8 ? 'point' : 'open';
      p.armL.hand = left > 0.8 ? 'point' : 'open';
      return p;
    },
  });
})();
