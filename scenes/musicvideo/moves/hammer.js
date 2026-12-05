/* scenes/musicvideo/moves/hammer.js [FIGURE move, 2026-12-04]: THE HAMMER SWING. From AP.v2c's high-striker swing
   (dopamine-meter.js): the head of a sledgehammer rests on the ground ahead; it is lifted, carried up and back over
   the head, pauses at the top, then comes over and down to STRIKE THE GROUND ON THE BEAT (u = 0 = 1), the knees giving
   and the trunk folding into the blow; a small rebound, and it settles back to rest. Both hands on the handle (the
   left at the end), feet in a wide split stance. The strike point is FIGURE.moves.hammer.target (floor frame).
   opts: handle (colour), head (colour). Props: the handle and the head. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const L = 0.5, HL = 0.065, HR = 0.042;       // handle length (to the head's centre), the head's half-length and radius
  const Y0 = F.STAND - 0.015;                   // the pelvis for this wide split stance (the feet must still reach)
  /* the handle angle (radians, 0 = forward, pi/2 = up) at which the head, held at hand height y, just touches the
     floor (solved once; the head's axis is square to the handle) */
  const touch = (y) => {
    let lo = -Math.PI / 2 + 0.01, hi = 0;
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, low = y + L * Math.sin(m) - HL * Math.abs(Math.cos(m)) - HR; if (low > 0) hi = m; else lo = m; }
    return (lo + hi) / 2;
  };
  const IMP = { x: 0.32, y: 0.38 }, REST = { x: 0.17, y: 0.54 };
  const thI = touch(IMP.y), thR = touch(REST.y);
  /* the swing's keys: the bottom (left) fist (x, y), the handle angle th, grip = how far up the handle the right fist
     is (it slides down to meet the left for the blow), the trunk's lean, the pelvis (dy, dx), the nod.
     The way down is an arc at arm's length in front of the body (over the head, out front, down to the ground). */
  const K = [
    { u: 0.0, x: IMP.x, y: IMP.y, th: thI, grip: 0.03, lean: 0.85, dy: -0.06, dx: -0.04, nod: 0.32, hit: true },
    { u: 0.07, x: 0.3, y: 0.41, th: thI + 0.1, grip: 0.03, lean: 0.78, dy: -0.052, dx: -0.035, nod: 0.3 },
    { u: 0.19, x: REST.x, y: REST.y, th: thR, grip: 0.05, lean: 0.3, dy: -0.02, dx: -0.012, nod: 0.2, stop: true },
    { u: 0.46, x: REST.x, y: REST.y, th: thR, grip: 0.05, lean: 0.3, dy: -0.02, dx: -0.012, nod: 0.2, stop: true },
    { u: 0.62, x: 0.2, y: 0.74, th: 0.3, grip: 0.1, lean: 0.1, dy: -0.008, dx: 0, nod: 0.02 },
    { u: 0.76, x: 0.06, y: 0.94, th: 2.2, grip: 0.06, lean: -0.08, dy: -0.004, dx: 0.004, nod: -0.12 },
    { u: 0.86, x: -0.01, y: 0.98, th: 3.45, grip: 0.1, lean: -0.15, dy: -0.002, dx: 0.008, nod: -0.15, stop: true },
    { u: 0.91, x: 0.13, y: 0.96, th: 2.1, grip: 0.08, lean: 0.0, dy: -0.01, dx: 0, nod: 0.0 },
    { u: 0.955, x: 0.33, y: 0.7, th: 0.55, grip: 0.05, lean: 0.4, dy: -0.035, dx: -0.02, nod: 0.18 },
    { u: 1.0, x: IMP.x, y: IMP.y, th: thI, grip: 0.03, lean: 0.85, dy: -0.06, dx: -0.04, nod: 0.32, hit: true },
  ];
  F.define('hammer', {
    about: 'a sledgehammer up and over the head, striking the ground ON the beat, then a rest',
    beats: 4, accent: [0], views: ['side', '3q'],
    target: [IMP.x + L * Math.cos(thI), 0, 0],
    pose(u, o) {
      const T = (f) => U.track(K, u, f);
      const th = T('th'), H = [T('x'), T('y'), -0.012];
      const dir = [Math.cos(th), Math.sin(th), 0];
      const rest = U.seg(u, 0.19, 0.24) * (1 - U.seg(u, 0.42, 0.46));
      const p = F.stand({ toe: 0.18 });
      p.legL.ik = [0.085, F.ANKLE, -0.1]; p.legR.ik = [-0.085, F.ANKLE, 0.1];
      p.root.y = Y0 + T('dy') - 0.006 * rest * U.dip(u, 4); p.root.x = T('dx');
      p.spine.lean = T('lean'); p.spine.bend = 0.12 * U.clamp(T('lean') / 0.85);
      p.head.nod = T('nod'); p.breath = 0.4 + 0.3 * Math.sin(TAU * u);
      // the fists on the handle: the left at the end, the right `grip` up it; the wrists sit FIGURE.HAND toward the shoulders
      const fistL = H, fistR = V.addk(H, dir, T('grip'));
      const R0 = F.solve(p);
      p.armL.ik = V.addk(fistL, V.norm(V.sub(R0.armL.sh, fistL)), F.HAND); p.armL.from = 'floor'; p.armL.elbow = [-0.3, -0.6, -0.9];
      p.armR.ik = V.addk(fistR, V.norm(V.sub(R0.armR.sh, fistR)), F.HAND); p.armR.from = 'floor'; p.armR.elbow = [-0.3, -0.6, 0.9];
      const headC = V.addk(H, dir, L);
      p.props = [
        {piece:"objSledgehammer",at:"handL",o:{component:"handle",geometry:{"handle":{ type: 'stick', a: V.addk(H, dir, -0.035), b: headC, r: 0.012, col: o.handle || '#8a4a32' }}}},
        {piece:"objSledgehammer",at:[0,0,0],o:{component:"head",geometry:{"head":{ type: 'block', at: headC, axis: [-Math.sin(th), Math.cos(th), 0], len: 2 * HL, r: HR, col: o.head || '#ff8a6a', face: '#ffd06a' }}}},
      ];
      return p;
    },
  });
})();
