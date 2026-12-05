/* scenes/musicvideo/moves/run.js [FIGURE move, 2026-12-04]: RUN. From AP.pkgE's runner (repeat-grow.js: the lean, the
   pumping arms, the high heel kick), rebuilt on planted feet. One cycle = two strides with a flight between them: the
   right foot lands at u = 0, the left at u = 0.5 (a footfall on every beat at the default 2 beats a cycle). A foot
   lands flat, rolls onto its ball and pushes off without sliding; in the air the heel kicks up behind, the knee drives
   forward, and the foot paws back to land still. Travels 2 x step per cycle.
   opts: step (0.5 units), lean (0.2), seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, B = F.BONES, TAU = U.TAU;
  const ST = 0.32, FLAT = 0.14;           // a foot's own phase: planted until ST (flat until FLAT, then onto the ball)
  const TO = 0.75, Z = 0.06;
  const step = (o) => o.step || 0.5;
  /* the swing's pitch: off the ball, toes down behind, then level, then flat to land */
  const swingPitch = (w) => (w < 0.3 ? U.lerp(TO, 1.0, U.ease.out2(w / 0.3)) : w < 0.75 ? U.lerp(1.0, 0.12, U.ease.inOut((w - 0.3) / 0.45)) : U.lerp(0.12, 0, U.smooth((w - 0.75) / 0.25)));
  function foot(v, x0, z, S) {
    // x0: the flat ankle's x of this footfall; the next one is x0 + 2S
    const bx = x0 + B.ball;
    if (v < FLAT) return { a: [x0, B.ankle, z], p: 0 };
    if (v < ST) { const p = TO * U.ease.out((v - FLAT) / (ST - FLAT)); return { a: F.footAt(bx, z, p, 'ball'), p }; }
    const w = (v - ST) / (1 - ST);
    const a0 = F.footAt(bx, z, TO, 'ball'), a1 = [x0 + 2 * S, B.ankle, z];
    const x = U.lerp(a0[0], a1[0], U.smooth(w));
    const y = U.lerp(a0[1], a1[1], w) + 0.2 * Math.sin(Math.PI * Math.pow(w, 0.85));
    return { a: [x, y, z], p: swingPitch(w) };
  }
  F.define('run', {
    about: 'a jog: two strides a cycle with a flight between, a footfall on every beat; planted feet never slide',
    beats: 2, accent: [0, 0.5], views: ['side', '3q'],
    travel: (o) => 2 * step(o),
    pose(u, o) {
      const S = step(o), lean = o.lean === undefined ? 0.2 : o.lean, s = (o.seed || 0) * 1.3;
      const p = F.base();
      p.ground = 'fixed';
      const xR = 0.1, xL = u < 0.5 ? xR - S : xR + S;                  // land close under the body (good form)
      const R = foot(u, xR, Z, S), Lf = foot(U.fract(u - 0.5), xL, -Z, S);
      p.legR.ik = R.a; p.legR.foot = R.p; p.legR.toe = 0;
      p.legL.ik = Lf.a; p.legL.foot = Lf.p; p.legL.toe = 0;
      p.root.x = 2 * S * u;
      p.root.y = 0.49 - 0.012 * Math.cos(2 * TAU * (u - ST / 2));   // lowest mid-stance (knee about 40 deg), highest mid-flight
      p.root.z = 0.01 * Math.cos(TAU * (u - ST / 2));
      const c = Math.cos(TAU * u);
      p.hips.yaw = -0.12 * c;
      p.hips.roll = -0.035 * Math.cos(TAU * (u - ST / 2));
      p.spine.lean = lean + 0.02 * Math.cos(2 * TAU * u);
      p.spine.twist = 0.22 * c;
      p.breath = 0.5 + 0.3 * Math.sin(2 * TAU * u + s);
      p.head.nod = -0.08 + 0.02 * Math.cos(2 * TAU * u);
      p.head.turn = -0.1 * c;
      // the arms pump against the legs, elbows bent near a right angle
      p.armR.swing = -0.62 * c + 0.12; p.armL.swing = 0.62 * c + 0.12;
      p.armR.bend = 1.4 + 0.25 * Math.max(0, -c); p.armL.bend = 1.4 + 0.25 * Math.max(0, c);
      p.armR.spread = p.armL.spread = 0.14;
      return p;
    },
  });
})();
