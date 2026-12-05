/* scenes/musicvideo/moves/steptouch.js [FIGURE move, Codex, 2026-12-04]: SIDE STEP AND BALL TAP.
   Two beats: right step ON beat 1, left ball taps beside it between beats; mirror on beat 2.
   The tap keeps its heel raised and the pelvis over the supporting foot. Every foot flight is eased.
   opts: seed (small hip/arm amplitude and follow-through variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const SHIFT = [{ u: 0, z: 0.065, stop: true }, { u: 0.22, z: 0.095, stop: true },
    { u: 0.5, z: -0.065, stop: true }, { u: 0.72, z: -0.095, stop: true },
    { u: 1, z: 0.065, stop: true }];
  function foot(v, side) {
    let z = side * 0.14, pitch = 0, lift = 0;
    if (v >= 0.54 && v < 0.72) {
      const w = (v - 0.54) / 0.18, e = U.ease.inOut(w);
      z = side * U.lerp(0.14, -0.055, e); pitch = 0.38 * e;
      lift = 0.05 * Math.pow(Math.sin(Math.PI * w), 2);
    } else if (v >= 0.72 && v < 0.8) { z = -side * 0.055; pitch = 0.38; }
    else if (v >= 0.8) {
      const w = (v - 0.8) / 0.2, e = U.ease.inOut(w);
      z = side * U.lerp(-0.055, 0.14, e); pitch = 0.38 * (1 - e);
      lift = 0.05 * Math.pow(Math.sin(Math.PI * w), 2);
    }
    const ankle = F.footAt(F.BONES.ball, z, pitch, 'ball');
    ankle[1] += lift;
    return { ankle, pitch };
  }
  F.define('steptouch', {
    about: 'step to the side and tap the other ball, hips and hands popping together',
    beats: 2, accent: [0, 0.5], views: ['3q', 'side', 'front'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 301);
      const lag = o.seed === undefined ? 0.035 : 0.032 + 0.006 * U.hash(o.seed, 302);
      const p = F.stand({ toe: 0, dip: 0.008 + 0.032 * a * U.dip(u, 2) });
      const R = foot(u, 1), L = foot(U.fract(u - 0.5), -1);
      p.legR.ik = R.ankle; p.legR.foot = R.pitch;
      p.legL.ik = L.ankle; p.legL.foot = L.pitch;
      p.root.z = U.track(SHIFT, u, 'z');
      const side = p.root.z / 0.095, hands = U.track(SHIFT, U.fract(u - lag), 'z') / 0.095;
      const pop = U.pulse(u, 0.22, 0.12) - U.pulse(u, 0.72, 0.12);
      p.root.z += 0.012 * a * pop;
      p.hips.roll = -0.1 * a * pop; p.hips.yaw = 0.07 * side;
      p.spine.side = -0.12 * a * pop; p.spine.twist = -0.1 * side;
      p.spine.lean = 0.03; p.head.turn = 0.22 * side;
      p.head.nod = 0.055 + 0.09 * U.dip(u - lag, 2);
      p.armR.ik = [0.1, -0.25, 0.105 + 0.065 * a * hands];
      p.armL.ik = [0.1, -0.25, -0.105 + 0.065 * a * hands];
      p.armR.elbow = [-0.3, -1, 0.5]; p.armL.elbow = [-0.3, -1, -0.5];
      p.armR.hand = p.armL.hand = 'open';
      p.breath = 0.4;
      return p;
    },
  });
})();
