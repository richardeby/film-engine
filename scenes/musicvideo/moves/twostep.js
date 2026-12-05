/* scenes/musicvideo/moves/twostep.js [FIGURE move, Codex, 2026-12-04]: HIP-HOP TWO-STEP.
   Four beats: right out, left close, left out, right close. Each eased flight lands ON its beat;
   the last flight anticipates the next beat 1. Pelvis travels over the feet with no net travel.
   opts: seed (small groove amplitude and arm follow-through variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const arc = (a, b, w) => [0, F.ANKLE + 0.045 * Math.pow(Math.sin(Math.PI * w), 2),
    U.lerp(a, b, U.ease.inOut(w))];
  const SHIFT = [{ u: 0, z: 0.065, stop: true }, { u: 0.25, z: 0.08, stop: true },
    { u: 0.5, z: -0.065, stop: true }, { u: 0.75, z: -0.08, stop: true },
    { u: 1, z: 0.065, stop: true }];
  F.define('twostep', {
    about: 'right out and close, left out and close, with an opposing arm groove',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], views: ['3q', 'side', 'front'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 201);
      const lag = o.seed === undefined ? 0.035 : 0.032 + 0.006 * U.hash(o.seed, 202);
      const p = F.stand({ toe: 0, dip: 0.008 + 0.032 * a * U.dip(u, 4) });
      p.legR.ik = u < 0.55 ? [0, F.ANKLE, 0.14] : u < 0.75 ? arc(0.14, -0.02, (u - 0.55) / 0.2) :
        u < 0.8 ? [0, F.ANKLE, -0.02] : arc(-0.02, 0.14, (u - 0.8) / 0.2);
      p.legL.ik = u < 0.05 ? [0, F.ANKLE, -0.14] : u < 0.25 ? arc(-0.14, 0.02, (u - 0.05) / 0.2) :
        u < 0.3 ? [0, F.ANKLE, 0.02] : u < 0.5 ? arc(0.02, -0.14, (u - 0.3) / 0.2) : [0, F.ANKLE, -0.14];
      p.root.z = U.track(SHIFT, u, 'z');
      const side = p.root.z / 0.08, swing = U.track(SHIFT, U.fract(u - lag), 'z') / 0.08;
      p.hips.yaw = 0.065 * a * side; p.hips.roll = -0.035 * side;
      p.spine.side = 0.08 * a * side; p.spine.twist = 0.07 * a * side;
      p.spine.lean = 0.025 + 0.04 * U.dip(u - lag, 4);
      p.head.nod = 0.06 + 0.15 * a * U.dip(u - lag, 4);
      p.head.turn = -0.08 * side;
      p.armR.ik = [0.1 + 0.025 * swing, -0.25, 0.11 - 0.065 * swing];
      p.armL.ik = [0.1 - 0.025 * swing, -0.25, -0.11 - 0.065 * swing];
      p.armR.elbow = [-0.3, -1, 0.5]; p.armL.elbow = [-0.3, -1, -0.5];
      p.armR.hand = p.armL.hand = 'open';
      p.breath = 0.4;
      return p;
    },
  });
})();
