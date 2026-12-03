/* peek: look out from cover and back (after takeCover).
   MOVES.peek({ dur = 0.9, aim = false, at:[x,y,z] })
   - high wall: the foot nearer the corner slides out, the hips shift, the torso leans and turns
     round the corner, the head leads; snaps back faster than it went out.
   - low wall: rises from the knee until the head clears the top, looks over (or aims over),
     ducks back down.
   at: what to look (or aim) at; by default a point 5 m beyond the corner / over the wall. */
(function () {
  const M = MOVES, V = M.V;
  M.def('peek', { group: 1, call: 'peek({ dur:0.9, aim:false })', params: 'dur (s held out), aim (bool), at [x,y,z]' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, cv = X.mx.cover;
    const hold = o.dur === undefined ? 0.9 : o.dur;
    if (!cv) return { dur: 0.1 };
    const C = cv.C, base = cv.pose;
    if (!cv.low) {
      const side = cv.side;
      const at = o.at || [C.corner[0] + C.dir[0] * 5, 1.5, C.corner[1] + C.dir[1] * 5];
      const out = Object.assign({}, base, { ps: 0.1 * side, ph: B.stand - 0.05 * H, side: 0.32 * side, twist: 0.32 * side, pitch: 0.02, turn: 0.6 * side, lookW: 1, lookAt: at,
        shrugL: 0, shrugR: 0 });
      if (!X.mx.kit) Object.assign(out, side > 0 ? { rIK: 0.0, rFlex: 0.35, rAbd: 0.35, rElb: 0.9 } : { lIK: 0.0, lFlex: 0.35, lAbd: 0.35, lElb: 0.9 });
      const t1 = 0.38, t2 = t1 + hold, t3 = t2 + 0.22;
      const foot = side > 0 ? 1 : 0;
      const pl = X.plants[foot];
      return {
        dur: t3 + 0.35, breathe: 1, breatheFrom: t3, breathT: 2.0,
        steps: [
          { foot, t0: 0.02, t1: 0.22, to: [pl.f + 0.02, pl.s + 0.13 * side], lift: 0.02, pStrike: -0.03 },
          { foot, t0: t2 + 0.02, t1: t2 + 0.2, to: [pl.f, pl.s], lift: 0.02, pStrike: -0.03 },
        ],
        keys: [
          { t: 0.1, c: { turn: 0.85 * side, ph: B.stand - 0.06 * H }, e: 'io' },     // the head goes first
          { t: t1, c: out, e: 'out' },
          { t: t1 + 0.15, c: { side: 0.36 * side, turn: 0.55 * side }, e: 'io' },
          { t: t2, c: { side: 0.34 * side }, e: 'io' },
          { t: t3, c: Object.assign({}, base, { lookW: 0, ph: base.ph - 0.015 * H, pitch: base.pitch - 0.05 }), e: 'in' },
          { t: t3 + 0.3, c: base, e: 'out' },
        ],
        wpn: (tl) => (o.aim && tl > 0.12 && tl < t2 + 0.05 ? { mode: 'aim', at } : { mode: 'low' }),
      };
    }
    // low wall: rise over it
    const at = o.at || [X.x0 + X.fr.F[0] * 6, 1.2, X.z0 + X.fr.F[2] * 6];
    const up = Object.assign({}, base, { ph: M.clamp(C.top + 0.12 - 0.41 * H, base.ph + 0.03 * H, B.stand - 0.1 * H), pf: 0.1, pitch: 0.12, bend: 0.12, nod: 0.0, lookW: 1, lookAt: at });
    const t1 = 0.42, t2 = t1 + hold, t3 = t2 + 0.26;
    return {
      dur: t3 + 0.35, breathe: 1, breatheFrom: t3, breathT: 2.0,
      keys: [
        { t: 0.12, c: { ph: base.ph - 0.02 * H, pitch: base.pitch + 0.06 }, e: 'io' },     // gather
        { t: t1, c: up, e: 'out' },
        { t: t2, c: { ph: up.ph - 0.01 * H }, e: 'io' },
        { t: t3, c: Object.assign({}, base, { ph: base.ph - 0.02 * H, lookW: 0 }), e: 'in' },
        { t: t3 + 0.3, c: base, e: 'out' },
      ],
      wpn: (tl) => (o.aim && tl > 0.2 && tl < t2 + 0.05 ? { mode: 'aim', at } : { mode: 'low' }),
    };
  }));
})();
