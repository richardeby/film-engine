/* scenes/musicvideo/moves/stepaside.js [FIGURE move, 2026-12-04]: STEP ASIDE. From AP.pkgA's outro, where the people on
   the pavement make way for the walker: two side steps out of the way (the near foot leads, the other follows, each
   lands ON a beat), the chest and head turning to watch whoever passes, a pause, then two steps back in.
   One cycle (2 bars): out by u = 0.3 (feet land at u 0.125 and 0.25), held to 0.5, back by 0.8 (landing on 0.625,
   0.75). To step aside and stay, clamp the phase inside `hold`. opts: side (+1 steps to its right, -1 left),
   dist (0.16 units), back (0.05: how far it also steps back), seed. Feet only move in the air: no sliding. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, B = F.BONES, TAU = U.TAU;
  /* one foot's move along an arc: w 0..1 */
  const arc = (a, b, w, lift) => { const e = U.ease.inOut(w); return [U.lerp(a[0], b[0], e), U.lerp(a[1], b[1], e) + lift * Math.pow(Math.sin(Math.PI * w), 1.5), U.lerp(a[2], b[2], e)]; };
  F.define('stepaside', {
    about: 'two side steps out of the way, turning to watch, then two back in; each footfall on a beat',
    beats: 8, accent: [0.125, 0.25, 0.625, 0.75], hold: [0.3, 0.5], views: ['3q', 'front', 'side'],
    pose(u, o) {
      const side = o.side || 1, D = o.dist || 0.16, BK = o.back === undefined ? 0.05 : o.back;
      const W = 0.075, A = B.ankle;
      const lead = side > 0 ? 'legR' : 'legL', trail = side > 0 ? 'legL' : 'legR';
      const lead0 = [0, A, side * W], trail0 = [0, A, -side * W];
      const lead1 = [-BK, A, side * (W + D)], trail1 = [-BK, A, side * (D - W)];
      // where each foot is: out (lead 0.02-0.125, trail 0.14-0.25), back (trail 0.52-0.625, lead 0.64-0.75)
      let pl, pt, liftL = 0, liftT = 0;
      if (u < 0.02) { pl = lead0; pt = trail0; }
      else if (u < 0.125) { const w = (u - 0.02) / 0.105; pl = arc(lead0, lead1, w, 0.05); pt = trail0; liftL = Math.sin(Math.PI * w); }
      else if (u < 0.14) { pl = lead1; pt = trail0; }
      else if (u < 0.25) { const w = (u - 0.14) / 0.11; pl = lead1; pt = arc(trail0, trail1, w, 0.045); liftT = Math.sin(Math.PI * w); }
      else if (u < 0.52) { pl = lead1; pt = trail1; }
      else if (u < 0.625) { const w = (u - 0.52) / 0.105; pl = lead1; pt = arc(trail1, trail0, w, 0.045); liftT = Math.sin(Math.PI * w); }
      else if (u < 0.64) { pl = lead1; pt = trail0; }
      else if (u < 0.75) { const w = (u - 0.64) / 0.11; pl = arc(lead1, lead0, w, 0.05); pt = trail0; liftL = Math.sin(Math.PI * w); }
      else { pl = lead0; pt = trail0; }
      // how far aside the body is (0..1): the pelvis follows the feet, dipping while it moves
      const out = u < 0.5 ? U.smooth(U.seg(u, 0.0, 0.27)) : 1 - U.smooth(U.seg(u, 0.5, 0.78));
      const moving = u < 0.5 ? U.bump(u, 0.135, 0.135) : U.bump(u, 0.64, 0.14);
      const p = F.stand({ width: W });
      p[lead].ik = pl; p[trail].ik = pt;
      p[lead].foot = -0.15 * liftL; p[trail].foot = -0.15 * liftT;
      p.root.z = side * D * out; p.root.x = -BK * out;
      p.root.y = F.STAND - 0.03 * moving - 0.008 * out;
      p.hips.roll = -side * 0.035 * moving;
      // turning to watch the one passing (on the side it stepped away from)
      const look = U.smooth(U.seg(u, 0.06, 0.32)) * (1 - U.smooth(U.seg(u, 0.5, 0.74)));
      p.hips.yaw = -side * 0.1 * look; p.spine.twist = -side * 0.36 * look;
      p.head.turn = -side * 0.42 * look + 0.04 * Math.sin(TAU * u * 3);
      p.head.nod = 0.04;
      p.spine.lean = -0.04 * look; p.breath = 0.4 + 0.2 * Math.sin(TAU * u * 2);
      for (const [k, sg] of [['armL', -1], ['armR', 1]]) { p[k].spread = 0.1 - 0.04 * look; p[k].bend = 0.24 + 0.16 * look; p[k].swing = 0.05 + 0.08 * look; }
      return p;
    },
  });
})();
