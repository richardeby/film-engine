/* scenes/musicvideo/moves/point.js [FIGURE move, Codex, 2026-12-04]: POINT SOMETHING OUT.
   Anticipate before the loop seam, extend ON beat 1, hold through beat 2, release on 3-4.
   opts: yaw (radians from forward, default 0.5, -1.2..1.2), up (pitch, default 0.1,
   -0.6..0.9), seed (reach and release timing), t (seconds for held breathing). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('point', {
    about: 'point forward and out with a following gaze, hold, then relax',
    beats: 4, accent: [0], hold: [0.08, 0.45], views: ['side', 'front'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 1201);
      const end = o.seed === undefined ? 0.74 : 0.735 + 0.01 * U.hash(o.seed, 1202);
      const k = u < 0.45 ? 1 : u < end ? 1 - U.smooth(U.seg(u, 0.45, end)) : U.smooth(U.seg(u, 0.84, 1));
      const yaw = U.clamp(o.yaw === undefined ? 0.5 : o.yaw, -1.2, 1.2);
      const up = U.clamp(o.up === undefined ? 0.1 : o.up, -0.6, 0.9);
      const life = Math.sin(TAU * (o.t === undefined ? u : o.t * 0.65));
      const hit = U.pulse(u, 0, 0.075), prep = U.pulse(u, 0.82, 0.08);
      const p = F.stand({ dip: 0.008 + 0.008 * k + 0.006 * prep });
      p.root.x = 0.018 * k; p.spine.lean = (0.1 + 0.01 * life) * k - 0.025 * prep;
      p.spine.twist = 0.12 * yaw * k; p.head.turn = 0.85 * yaw * k;
      p.head.nod = -up * k + 0.025 * hit; p.breath = 0.35 + k * (0.12 + 0.05 * life);
      p.armL.swing = -0.025 * k; p.armL.bend = 0.25; p.armL.hand = 'open';
      const R = F.solve(p), d = V.rotY([Math.cos(up) * Math.cos(yaw), Math.sin(up), Math.cos(up) * Math.sin(yaw)], R.yawC);
      p.armR.from = 'floor'; p.armR.ik = V.addk(R.armR.sh, d, 0.278 * a + 0.004 * hit);
      p.armR.w = k; p.armR.elbow = [-0.3, -1, 0.5];
      // Change shape mid-flight, before the relaxed hand reaches the thigh.
      p.armR.hand = k > 0.55 ? 'point' : 'open';
      return p;
    },
  });
})();
