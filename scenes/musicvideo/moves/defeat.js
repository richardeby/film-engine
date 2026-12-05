/* scenes/musicvideo/moves/defeat.js [FIGURE move, Codex, 2026-12-04]: Eight beats:
   collapse onto both knees on 3, fists on the thighs, hang, then slowly rise. opts: seed, t.
   Kneeling geometry is constructed from shin and thigh lengths above a fixed ball contact. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  const A = F.footAt(F.BONES.ball, 0, 1.1, 'ball'), KNEE_Y = 0.035;
  const KNEE_X = A[0] + Math.sqrt(F.BONES.shin ** 2 - (A[1] - KNEE_Y) ** 2);
  const HIP_X = KNEE_X - 0.035, HIP_Y = KNEE_Y + Math.sqrt(F.BONES.thigh ** 2 - 0.035 ** 2);
  const KEYS = [{u:0,k:0},{u:0.08,k:0.12},{u:0.25,k:1},{u:0.56,k:1},{u:0.875,k:0},{u:1,k:0}].map(k => ({...k,stop:true}));
  F.define('defeat', {
    about: 'drop onto both knees, hang the head over heavy fists and slowly rise',
    beats: 8, accent: [0.25], hold: [0.28, 0.55], travel: 0, views: ['side', '3q'],
    pose(u, o) {
      const k = U.track(KEYS, u, 'k'), pitch = 1.1 * k;
      const p = F.stand({ width: 0.05, toe: 0, dip: 0.012 });
      p.root.x = HIP_X * k; p.root.y = U.lerp(0.493, HIP_Y, k);
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        p['leg' + s].foot = pitch; p['leg' + s].ik = F.footAt(F.BONES.ball, side * 0.05, pitch, 'ball');
        p['leg' + s].knee = [1, 0, 0];
        p['arm' + s].hand = 'fist';
      }
      p.spine.lean = 0.56 * k; p.spine.bend = 0.12 * k;
      p.head.nod = 0.65 * k; p.head.tilt = 0.06 * k * (0.9 + 0.2 * U.hash(o.seed || 0, 12006));
      p.breath = 0.2 + 0.04 * Math.sin(o.t === undefined ? U.TAU * 2 * u : 2 * o.t);
      const R = F.solve(p);
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        const leg = R['leg' + s], arm = R['arm' + s], hint = [-0.5, -0.6, side];
        const thigh = V.add(V.lerp(leg.hip, leg.knee, 0.14), [0.055, 0.025, side * 0.018]);
        const hand = V.lerp(V.add(arm.sh, [0.06, -0.295, side * 0.025]), thigh, k);
        const q = F.ik(arm.sh, hand, F.BONES.upper, F.BONES.fore + F.HAND, hint);
        p['arm' + s].ik = V.addk(q.mid, V.norm(V.sub(q.end, q.mid)), F.BONES.fore);
        p['arm' + s].from = 'floor'; p['arm' + s].elbow = hint;
      }
      return p;
    },
  });
})();
