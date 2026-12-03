/* lookAround: an alert look one way, then the other, then back.
   MOVES.lookAround({ dur = 2.6, wide = 1, first = 'left'|'right' })
   The head leads each sweep, the chest and hips follow a beat later (the feet stay put); the weight shifts toward the side
   being looked at, knees soft, arms a little raised from the sides. Holds briefly at each end. */
(function () {
  const M = MOVES, D = M.drama;
  M.def('lookAround', { group: 2, call: 'lookAround({ dur:2.6, wide:1 })', params: "dur (s), wide (0.5-1.4), first ('left'|'right')" }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, T = o.dur || 2.6, w = o.wide || 1, s1 = o.first === 'right' ? 1 : -1;
    const base = D.relax(B, { ph: B.stand - 0.02 * H, pitch: 0.06, bend: 0.06, lFlex: 0.12, rFlex: 0.12, lElb: 0.45, rElb: 0.45, lAbd: 0.2, rAbd: 0.2, lookW: 0 });
    return {
      dur: T + 0.2,
      keys: [
        { t: 0.25, c: Object.assign({}, base, { turn: 0.15 * s1 }), e: 'io' },
        { t: 0.22 * T, c: { turn: 1.0 * w * s1, nod: 0.0, tilt: 0.04 * s1 }, e: 'io' },
        { t: 0.3 * T, c: { twist: 0.28 * w * s1, pyaw: 0.3 * w * s1, ps: 0.022 * s1, side: -0.02 * s1 }, e: 'io' },
        { t: 0.45 * T, c: { turn: 0.92 * w * s1 }, e: 'io' },
        { t: 0.66 * T, c: { turn: -1.05 * w * s1, nod: -0.06, tilt: -0.04 * s1 }, e: 'io' },
        { t: 0.75 * T, c: { twist: -0.3 * w * s1, pyaw: -0.3 * w * s1, ps: -0.022 * s1, side: 0.02 * s1 }, e: 'io' },
        { t: 0.86 * T, c: { turn: -0.97 * w * s1 }, e: 'io' },
        { t: T, c: Object.assign({}, base, { turn: 0, twist: 0, pyaw: 0, ps: 0, side: 0, tilt: 0 }), e: 'io' },
      ],
      breathe: 1, breathT: 2.4,
    };
  }));
})();
