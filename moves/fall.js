/* fall: going down to the ground, three kinds. Ends lying (forward, backward) or kneeling (knees).
   MOVES.fall({ dir: 'forward' | 'backward' | 'knees' })
   - forward: a trip. One lunging catch step, the knees go, the hands reach out and take the
     weight (IK-planted on the sand), the arms give, the chest lands and bounces, the head turns.
   - backward: two staggering steps back, the feet go out from under, the seat lands first (a
     drop, then compression), then the back; the head whips and settles. (Adapted from the
     engine-v2 T2 fall, which held up over four review rounds.)
   - knees: the legs give, the toes tuck, both knees hit (compression), then the body sinks back
     onto the heels and slumps, head bowed, arms hanging.
   Feet are planted throughout; the lying body keeps its feet planted on the toes or heels. */
(function () {
  const M = MOVES, V = M.V, PL = M.places;
  function forward(X) {
    const B = X.B, H = X.H, w = B.stanceHalf, pl = X.plants;
    const back = pl[0].f <= pl[1].f ? 0 : 1, front = 1 - back;          // the trailing foot makes the catch step
    const sb = back ? 1 : -1, sf = -sb;
    const hand = (s) => X.pt(1.5, s * 0.17 * H, 0.035);
    const hints = PL.braceHints(X);
    const st = M.P.stand(B);
    return {
      dur: 1.9, breathe: 0.6, breatheFrom: 1.4, breathT: 1.7,
      steps: [
        { foot: back, t0: 0.1, t1: 0.3, to: [0.5, sb * w * 0.9], lift: 0.05, pStrike: -0.18 },                         // the catch step
        { foot: front, t0: 0.34, t1: 0.56, to: [0.2, sf * w * 0.8], lift: 0.015, pOff: 0.45, pStrike: 0.9, hold: 1.25 }, // back foot drags up onto its toes
        { foot: back, t0: 0.5, t1: 0.66, to: [0.46, sb * w * 0.8], lift: 0.0, pOff: 0.2, pStrike: 0.9, hold: 1.25 },    // front foot rolls onto its toes
        { foot: front, t0: 0.74, t1: 1.02, to: [0.4, sf * w * 0.8], lift: 0.0, pOff: 1.25, pStrike: 1.3, hold: 1.3 },  // drags as the body stretches out
      ],
      keys: [
        { t: 0.12, c: Object.assign({}, st, { pf: 0.12, ph: B.stand - 0.012 * H, pitch: 0.34, bend: 0.2, nod: -0.25, lFlex: 0.7, rFlex: 0.85, lElb: 0.6, rElb: 0.55, lAbd: 0.25, rAbd: 0.25 }), e: 'io' },
        { t: 0.32, c: { pf: 0.46, ph: B.stand - 0.09 * H, pitch: 0.6, bend: 0.32, nod: -0.5, lFlex: 1.25, rFlex: 1.35, lElb: 0.35, rElb: 0.35, lAbd: 0.35, rAbd: 0.35 }, e: 'io' },
        // knees go, hands reach for the ground
        { t: 0.56, c: Object.assign({ pf: 0.82, ph: 0.31 * H, pitch: 0.82, bend: 0.36, nod: -0.62, lIK: 1, rIK: 1, lT: hand(-1), rT: hand(1) }, hints), e: 'in' },
        { t: 0.64, c: { ph: 0.29 * H, pitch: 0.95 }, e: 'out' },
        // the hands take it, the arms give
        { t: 0.74, c: { pf: 0.92, ph: 0.22 * H, pitch: 1.12, bend: 0.3, nod: -0.75 }, e: 'io' },
        { t: 0.86, c: { pf: 1.0, ph: 0.15 * H, pitch: 1.3, bend: 0.18, nod: -0.85 }, e: 'io' },
        // the chest lands, a small bounce
        { t: 1.0, c: { pf: 1.08, ph: 0.075 * H, pitch: 1.52, bend: 0.05, nod: -0.95 }, e: 'in' },
        { t: 1.08, c: { ph: 0.083 * H, nod: -1.05 }, e: 'out' },
        { t: 1.2, c: { ph: 0.075 * H, nod: -0.9 }, e: 'io' },
        // the head turns to the side and rests
        { t: 1.7, c: { turn: 1.05, nod: -0.55, tilt: 0.25 }, e: 'io' },
      ],
    };
  }
  function backward(X, shove) {
    const B = X.B, H = X.H, st = M.P.stand(B);
    return {
      dur: 1.9, breathe: 0.7, breatheFrom: 1.45, breathT: 1.6,
      steps: [
        { foot: 1, t0: 0.14, t1: 0.36, to: [-0.15, 0.07], lift: 0.05 },
        { foot: 0, t0: 0.36, t1: 0.58, to: [-0.74, -0.02], lift: 0.05, pStrike: -0.3 },
        { foot: 1, t0: 0.6, t1: 1.06, to: [-0.42, 0.09], lift: 0.26, pStrike: -0.5, hold: -0.35 },
        { foot: 0, t0: 0.74, t1: 1.18, to: [-0.5, -0.09], lift: 0.3, pStrike: -0.5, hold: -0.3 },
      ],
      keys: (shove ? [
        // shoved: the chest is knocked back first (engine-v2 T2)
        { t: 0.1, c: Object.assign({}, st, { pf: -0.12, pitch: -0.3, bend: -0.25, nod: 0.35, lFlex: 1.0, lElb: 0.5, lAbd: 0.4, rFlex: 0.95, rElb: 0.45, rAbd: 0.45 }), e: 'out3' },
        { t: 0.36, c: { pf: -0.55, ph: B.stand - 0.06, pitch: -0.5, bend: -0.3, nod: 0.3, lFlex: 1.4, rFlex: 0.6, lAbd: 0.9, rAbd: 0.8 }, e: 'io' },
        { t: 0.6, c: { pf: -0.86, ph: B.stand * 0.72, pitch: -0.45, bend: -0.1, nod: 0.5, lFlex: 1.0, rFlex: 1.1, lAbd: 0.6, rAbd: 0.6, lElb: 0.4, rElb: 0.4 }, e: 'in' },
      ] : [
        // loses balance: the hips go back first, the chest and arms come forward to fight it
        { t: 0.1, c: Object.assign({}, st, { pf: -0.1, ph: B.stand - 0.02 * H, pitch: 0.06, bend: 0.2, nod: 0.28, lFlex: 1.15, lElb: 0.55, lAbd: 0.3, rFlex: 0.85, rElb: 0.5, rAbd: 0.35 }), e: 'out3' },
        { t: 0.36, c: { pf: -0.5, ph: B.stand - 0.09 * H, pitch: -0.08, bend: 0.26, nod: 0.36, lFlex: 1.55, rFlex: 0.75, lAbd: 0.85, rAbd: 0.7, lElb: 0.4, rElb: 0.6 }, e: 'io' },
        { t: 0.6, c: { pf: -0.86, ph: B.stand * 0.68, pitch: -0.22, bend: 0.22, nod: 0.5, lFlex: 1.1, rFlex: 1.25, lAbd: 0.6, rAbd: 0.65, lElb: 0.4, rElb: 0.4 }, e: 'in' },
      ]).concat([
        { t: 0.84, c: { pf: -1.12, ph: 0.085 * H, pitch: -0.35, bend: 0.25, nod: 0.65, lFlex: 0.5, rFlex: 0.4 }, e: 'in' },        // the seat lands
        { t: 0.96, c: { ph: 0.09 * H, pitch: -0.7, bend: 0.0, nod: 0.5, lAbd: 0.9, rAbd: 0.9, lFlex: 0.2, rFlex: 0.1 }, e: 'out' },
        { t: 1.24, c: { pf: -1.18, ph: 0.068 * H, pitch: -1.38, bend: -0.05, nod: 0.35, lAbd: 1.25, rAbd: 1.2, lFlex: 0.1, rFlex: -0.1, lElb: 0.5, rElb: 0.4 }, e: 'out' },   // the back
        { t: 1.39, c: { nod: 0.25 }, e: 'io' },
        { t: 1.8, c: { nod: 0.4 }, e: 'io' },
      ]),
    };
  }
  function knees(X) {
    const B = X.B, H = X.H, pl = X.plants, st = M.P.stand(B);
    const fF = (pl[0].f + pl[1].f) / 2 - 0.16;
    return {
      dur: 1.7, breathe: 1.2, breatheFrom: 1.2, breathT: 2.4,
      steps: [
        { foot: 0, t0: 0.1, t1: 0.36, to: [pl[0].f - 0.16, pl[0].s], lift: 0.01, pOff: 0.3, pStrike: 0.9, hold: 1.2 },
        { foot: 1, t0: 0.16, t1: 0.4, to: [pl[1].f - 0.15, pl[1].s], lift: 0.01, pOff: 0.3, pStrike: 0.9, hold: 1.2 },
      ],
      keys: [
        { t: 0.1, c: Object.assign({}, st, { ph: B.stand - 0.012 * H, pitch: 0.06, bend: 0.1, nod: 0.2, lFlex: 0.2, rFlex: 0.18, lElb: 0.3, rElb: 0.3 }), e: 'io' },
        { t: 0.44, c: { ph: 0.3 * H, pf: fF + 0.5, pitch: 0.1, bend: 0.24, nod: 0.32, lFlex: 0.38, rFlex: 0.32, lAbd: 0.28, rAbd: 0.26, lElb: 0.45, rElb: 0.4 }, e: 'in' },     // the knees hit
        { t: 0.52, c: { ph: 0.274 * H, bend: 0.32, nod: 0.46, shrugL: -0.014 * H, shrugR: -0.014 * H }, e: 'out' },
        { t: 0.66, c: { ph: 0.282 * H, shrugL: 0, shrugR: 0 }, e: 'io' },
        { t: 1.35, c: { ph: 0.2 * H, pf: fF + 0.2, pitch: 0.16, bend: 0.5, nod: 0.62, lFlex: 0.12, rFlex: 0.1, lAbd: 0.12, rAbd: 0.14, lElb: 0.3, rElb: 0.35 }, e: 'io' },  // sinks onto the heels
      ],
    };
  }
  M.def('fall', { group: 3, call: "fall({ dir:'forward' | 'backward' | 'knees' })", params: 'dir, shove (backward: knocked back by a blow instead of losing balance)' }, (o) => M.act({}, (X) => {
    const d = o.dir || 'forward';
    return d === 'backward' ? backward(X, o.shove) : d === 'knees' ? knees(X) : forward(X);
  }));
})();
