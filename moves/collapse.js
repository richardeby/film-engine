/* collapse: a faint. Limp, nothing braces.
   MOVES.collapse({ side: 1 | -1 })   side: which way the face turns when he lands (1 = right)
   The head drops first, the knees buckle straight down (both hit), the body folds and topples
   forward onto the chest with the arms trailing, a small bounce, the face turned to one side.
   The springs are loosened during the fall (target.stiff) so the limbs lag and flop. */
(function () {
  const M = MOVES, V = M.V;
  M.def('collapse', { group: 3, call: 'collapse({ side: 1 })', params: 'side (face turns right 1 / left -1)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, pl = X.plants, st = M.P.stand(B);
    const side = o.side || 1;
    const fF = (pl[0].f + pl[1].f) / 2 - 0.12;
    return {
      dur: 2.0, breathe: 0.35, breatheFrom: 1.6, breathT: 3.2,
      steps: [
        { foot: 0, t0: 0.24, t1: 0.5, to: [pl[0].f - 0.12, pl[0].s * 0.9], lift: 0.004, pOff: 0.3, pStrike: 0.95, hold: 1.22 },
        { foot: 1, t0: 0.28, t1: 0.54, to: [pl[1].f - 0.12, pl[1].s * 0.9], lift: 0.004, pOff: 0.3, pStrike: 0.95, hold: 1.22 },
        // the toes drag back as the body stretches out on the ground
        { foot: 0, t0: 0.84, t1: 1.12, to: [pl[0].f - 0.1, pl[0].s * 0.9], lift: 0.0, pOff: 1.22, pStrike: 1.35, hold: 1.35 },
        { foot: 1, t0: 0.88, t1: 1.16, to: [pl[1].f - 0.1, pl[1].s * 0.9], lift: 0.0, pOff: 1.22, pStrike: 1.35, hold: 1.35 },
      ],
      keys: [
        // the head goes first, the shoulders sag
        { t: 0.2, c: Object.assign({}, st, { ph: B.stand - 0.006 * H, nod: 0.42, bend: 0.12, shrugL: -0.012 * H, shrugR: -0.012 * H, lFlex: 0.02, rFlex: 0.04, lAbd: 0.06, rAbd: 0.06, lElb: 0.12, rElb: 0.12, tilt: 0.12 * side }), e: 'io' },
        // the knees buckle: straight down
        { t: 0.52, c: { ph: 0.3 * H, pf: fF + 0.48, pitch: 0.16, bend: 0.42, nod: 0.62 }, e: 'in' },
        { t: 0.6, c: { ph: 0.27 * H, bend: 0.5, nod: 0.72 }, e: 'out' },
        // folds and topples forward
        { t: 0.9, c: { ph: 0.17 * H, pf: fF + 0.8, pitch: 0.95, bend: 0.4, nod: 0.45, lFlex: -0.15, rFlex: -0.1, lAbd: 0.2, rAbd: 0.22 }, e: 'in' },
        { t: 1.08, c: { ph: 0.074 * H, pf: fF + 0.96, pitch: 1.52, bend: 0.04, nod: -0.4, turn: 0.9 * side, lFlex: 0.08, rFlex: 0.1, lAbd: 0.14, rAbd: 0.16, lElb: 0.3, rElb: 0.25 }, e: 'in' },
        { t: 1.17, c: { ph: 0.082 * H, nod: -0.5 }, e: 'out' },
        { t: 1.34, c: { ph: 0.074 * H, nod: -0.42, turn: 1.0 * side }, e: 'io' },
      ],
      post: (c, tl) => { c.stiff = tl < 1.5 ? 0.62 : 1; },
    };
  }));
})();
