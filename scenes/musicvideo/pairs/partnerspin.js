/* FIGURE pair, batch 21, 2026-12-04. A guides B's right hand over B's head.
   B turns once on a fixed right ball, spots, lands on beat 6, then both step.
   The pivot construction follows moves/spin.js without depending on that file. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, T = U.TAU;
  const rise = (u, a, b) => U.smooth(U.seg(u, a, b));
  F.define('partnerspin', {
    about: 'a raised joined hand guides one full spotted turn and a facing step',
    beats: 8, accent: [0.125, 0.625, 0.875], views: ['side', '3q'],
    pair: { gap: 0.56 },
    meet: [{ a: 'palmR', b: 'palmR', from: 0.125, to: 0.69, off: 0.030, tol: 0.002, why: 'joined right hands above B throughout the full turn' }],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('partnerspin', o);
      const grip = rise(u, 0.015, 0.125) * (1 - rise(u, 0.69, 0.86));
      const lift = rise(u, 0.14, 0.23) * (1 - rise(u, 0.56, 0.625));
      const yaw = T * U.ease.inOut(U.seg(u, 0.23, 0.56));
      const step = u > 0.80 && u < 0.875 ? Math.pow(Math.sin(Math.PI * U.seg(u, 0.80, 0.875)), 2) : 0;
      const p = F.stand({ toe: 0, dip: b ? 0 : 0.015, x: b ? 0 : 0.10, z: b ? 0 : -0.10 });
      if (b) {
        const shift = rise(u, 0.03, 0.14) * (1 - rise(u, 0.69, 0.86));
        const h = V.rotY([0, 0, F.BONES.hipW], yaw);
        p.root.x = (F.BONES.ball - h[0]) * shift; p.root.z = (0.075 - h[2]) * shift;
        p.root.yaw = yaw; p.root.y = 0.43 + 0.01 * lift - 0.02 * U.pulse(u, 0.125, 0.06) - 0.025 * U.pulse(u, 0.625, 0.05) - 0.015 * step;
        p.legR.foot = 0.55 * lift;
        p.legR.ik = F.footAt(F.BONES.ball, 0.075, p.legR.foot, 'ball', yaw); p.legR.yaw = yaw;
        Object.assign(p.legL, { w: 1 - lift, swing: 0.8, spread: 0.35, bend: 1.9, foot: 0.5 * lift });
        p.legL.ik[1] += 0.045 * step;
        const y = yaw % T;
        p.head.turn = (y < 1.05 ? -y : y > T - 1.05 ? T - y : U.lerp(-1.05, 1.05, rise(y, Math.PI - 0.45, Math.PI + 0.45))) * lift;
        p.armL.ik = [0.08, -0.20, -0.07]; p.armL.elbow = [-0.3, -0.5, -1]; p.armL.hand = 'open';
      } else {
        p.root.x += 0.03 * grip; p.root.y -= 0.015 * step;
        p.spine.lean = 0.20 * grip; p.head.nod = -0.12 * grip; p.head.turn = -0.12 * grip;
        p.legL.ik[1] += 0.045 * step;
        Object.assign(p.armL, { swing: 0.1, spread: 0.2 + 0.25 * lift, bend: 0.5, hand: 'open' });
      }
      p.breath = 0.4; p.armR.hand = 'open'; p.armR.w = 1;
      p.armR.elbow = [0, 0, 1];
      const q = [0.12, 0.95, 0.075];
      const target = b ? q : F.partner(q, gap);
      target[0] -= 0.015;
      // Move the target with full IK: blending an overhead pole against a
      // hanging FK arm would flip the elbow during pickup and release.
      const sh = F.solve(p).armR.sh;
      F.reach(p, 'armR', V.lerp(V.add(sh, [0.10, -0.23, 0.04]), target, grip), 'palm');
      return p;
    },
  });
})();
