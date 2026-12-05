/* FIGURE pair, batch 21, 2026-12-04. Fixed padded right elbows, joined palms.
   The clasp travels on the intersection of the two forearm reach spheres.
   Shoulder placement and the elbow pole solve the exact elbow AND hand targets;
   A pins B ON beat 4 (u=.375), holds, and both reset without breaking the clasp. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  const H = 0.50, X = 0.10, Z = 0, PALM = 0.017, LEN = F.BONES.fore + F.BONES.hand * 1.5;
  const RAD = Math.sqrt(LEN * LEN - (X - PALM) * (X - PALM));
  const shoulder = V.mul(V.norm([-0.09, 0.115, 0.06]), F.BONES.upper);
  F.define('armwrestle', {
    about: 'elbows planted, clasped hands strain, A wins ON beat 4, then reset',
    beats: 8, accent: [0, 0.125, 0.25, 0.375], views: ['side', '3q'],
    pair: { gap: 0.48 },
    meet: [
      { a: 'palmR', b: 'palmR', from: 0, to: 1, off: 2 * PALM, tol: 0.002, why: 'right palms clasped throughout the contest and reset' },
      { a: 'prop0', b: 'elR', from: 0, to: 1, off: 0.015, tol: 0.002, why: 'B right elbow planted on its table pad' },
      { a: 'elR', b: 'elR', from: 0, to: 1, off: Math.hypot(2 * X, 2 * Z), tol: 0.002, why: 'both right elbows remain on their separated pads' },
    ],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('armwrestle', o);
      const pin = U.smooth(U.seg(u, 0.27, 0.375)) * (1 - U.smooth(U.seg(u, 0.53, 0.80)));
      const angle = (1 - pin) * 0.18 * Math.sin(U.TAU * 4 * u) + pin * Math.PI / 2;
      const p = F.stand({ width: 0.115, toe: 0.05 }); p.root.y = 0.33;
      p.legR.ik[0] = 0.10; p.legL.ik[0] = 0.10;
      p.legR.knee = [0.4, 0, 1]; p.legL.knee = [0.4, 0, -1];
      p.spine.lean = 0.10 + 0.06 * pin * (b ? -1 : 1);
      p.head.nod = 0.20 + 0.08 * pin; p.head.tilt = (b ? -1 : 1) * 0.10 * pin;
      p.breath = 0.65; p.shrug = 0.1 + 0.15 * U.dip(u, 8);
      const e = [gap / 2 - X, H, Z], sh = V.add(e, shoulder);
      const old = F.solve(p).armR.sh, delta = V.sub(sh, old);
      p.root.x += delta[0]; p.root.y += delta[1]; p.root.z += delta[2];
      const q = [gap / 2 - PALM, H + RAD * Math.cos(angle), Z + (b ? -1 : 1) * RAD * Math.sin(angle)];
      Object.assign(p.armR, { hand: 'open', from: 'floor', ik: V.addk(e, V.sub(q, e), F.BONES.fore / LEN), elbow: V.sub(e, sh) });
      p.armL.ik = [0.10, -0.18, -0.14]; p.armL.elbow = [-0.4, -0.7, -1]; p.armL.hand = 'fist';
      const seat = {piece:"objSeat",at:"ankleL",o:{component:"body",geometry:{["body"]:{ type: 'box', at: [0.005, 0.105, -0.015], size: [0.22, 0.21, 0.24], col: '#566d89', depth: 0.08 }}}};
      if (b) p.props = [seat];
      else p.props = [
        {piece:"objArmWrestlingTable",at:"handR",o:{component:"pad-left",geometry:{["pad-left"]:{ type: 'box', at: [gap / 2 + X, H - 0.015, -Z], size: [0.10, 0.01, 0.10], col: '#36576a' }}}},
        {piece:"objArmWrestlingTable",at:"handL",o:{component:"top",geometry:{["top"]:{ type: 'box', at: [gap / 2, H - 0.045, 0], size: [0.37, 0.05, 0.47], col: '#ac794f', top: '#d6a36d' }}}},
        {piece:'objArmWrestlingTable',at:'handL',o:{component:'pad-right',geometry:{'pad-right':{ type: 'box', at: [gap / 2 - X, H - 0.015, Z], size: [0.10, 0.01, 0.10], col: '#36576a' }}}},
        seat,
        {piece:"objArmWrestlingTable",at:"ankleR",o:{component:"base",geometry:{["base"]:{ type: 'box', at: [gap / 2, 0.215, 0], size: [0.08, 0.43, 0.18], col: '#80604b' }}}},
      ];
      return p;
    },
  });
})();
