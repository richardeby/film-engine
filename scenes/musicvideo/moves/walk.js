/* scenes/musicvideo/moves/walk.js [FIGURE move, 2026-12-04]: WALK. From AP.pkgD's walker (amygdala-alarm.js: the
   foot cycle, stance 60%, IK knees) and AP.pkgA's walk (intro.js: the arm swing). One cycle = two steps: the right
   heel strikes at u = 0, the left at u = 0.5, so with the default 2 beats a cycle every footfall lands on a beat.
   Each foot rolls heel -> flat -> ball while it is planted (its contact never slides), then swings to the next step.
   The figure travels 2 x step per cycle (FIGURE.pose carries it forward; draw with view.follow to walk on the spot).
   opts: step (0.28 units, a step's length), arms (0..1 arm swing, default 1), seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, B = F.BONES, TAU = U.TAU;
  const HS = -0.22, TO = 0.55;                 // the foot's pitch at heel strike (toes up) and toe-off (heel up)
  const ROCK = 0.08, FLAT = 0.42, OFF = 0.62;  // a foot's own phase: heel rock, flat, ball rock, then the swing
  const LIFT = 0.05, Z = 0.065;
  const step = (o) => o.step || 0.28;
  /* a foot's ankle and pitch at its own phase v (0 = heel strike), for a footfall whose heel lands at hx */
  function foot(v, hx, z, S) {
    const flat = F.footAt(hx, z, 0, 'heel'), bx = flat[0] + B.ball;
    if (v < ROCK) { const p = U.lerp(HS, 0, U.ease.out2(v / ROCK)); return { a: F.footAt(hx, z, p, 'heel'), p }; }
    if (v < FLAT) return { a: flat, p: 0 };
    if (v < OFF) { const p = TO * U.ease.sine((v - FLAT) / (OFF - FLAT)); return { a: F.footAt(bx, z, p, 'ball'), p }; }
    const w = (v - OFF) / (1 - OFF);
    const a0 = F.footAt(bx, z, TO, 'ball'), a1 = F.footAt(hx + 2 * S, z, HS, 'heel');
    const x = U.lerp(a0[0], a1[0], U.ease.inOut(w));
    const y = U.lerp(a0[1], a1[1], w) + LIFT * Math.sin(Math.PI * Math.pow(w, 0.8));
    const p = U.lerp(TO, HS, U.smooth(Math.min(1, w * 1.2)));
    return { a: [x, y, z], p };
  }
  F.define('walk', {
    about: 'two steps a cycle, a footfall on every beat; heels roll to toes, planted feet never slide',
    beats: 2, accent: [0, 0.5], views: ['side', '3q'],
    travel: (o) => 2 * step(o),
    pose(u, o) {
      const S = step(o), arms = o.arms === undefined ? 1 : o.arms, s = (o.seed || 0) * 0.9;
      const p = F.base();
      p.ground = 'fixed';
      const hxR = 0.6 * S - B.heel;                                   // this cycle's right heel strike (u = 0)
      const hxL = u < 0.5 ? hxR - S : hxR + S;                         // the left foot's footfall (u = 0.5, or the last one)
      const R = foot(u, hxR, Z, S), Lf = foot(U.fract(u - 0.5), hxL, -Z, S);
      p.legR.ik = R.a; p.legR.foot = R.p; p.legR.toe = 0;
      p.legL.ik = Lf.a; p.legL.foot = Lf.p; p.legL.toe = 0;
      // the pelvis: steady forward, highest over the planted foot, shifting over it
      p.root.x = 2 * S * u;
      p.root.y = 0.495 - 0.013 * Math.cos(2 * TAU * u);
      p.root.z = 0.012 * Math.sin(TAU * u);
      const c = Math.cos(TAU * u);
      p.hips.yaw = -0.09 * c;                     // the hip of the leading leg comes forward
      p.hips.roll = -0.035 * Math.sin(TAU * u);   // the free side's hip drops
      p.spine.twist = 0.16 * c;                   // the shoulders turn against the hips
      p.spine.lean = 0.05 + 0.012 * Math.cos(2 * TAU * u);
      p.breath = 0.3 + 0.1 * Math.sin(TAU * u + s);
      p.head.nod = 0.03 - 0.01 * Math.cos(2 * TAU * u);
      p.head.turn = -0.07 * c;                    // the gaze stays ahead
      const A = 0.38 * arms;
      p.armR.swing = -A * c; p.armL.swing = A * c;
      p.armR.bend = 0.25 + 0.3 * Math.max(0, -c) * arms; p.armL.bend = 0.25 + 0.3 * Math.max(0, c) * arms;
      p.armR.spread = p.armL.spread = 0.11;
      return p;
    },
  });
})();
