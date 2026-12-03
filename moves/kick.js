/* kick: a front push kick with the rear (right) leg.
   MOVES.kick({ at:'B' | [x,y,z], height = 0.9 (m, foot at impact) })
   Chamber (knee up, foot under it), drive the heel out to the target while the body leans back
   and the hips push through, hold the impact frame, re-chamber, set the foot down a step
   forward. The support foot stays planted the whole time; the arms keep a guard. */
(function () {
  const M = MOVES, V = M.V;
  M.def('kick', { group: 1, call: "kick({ at:'B', height:0.9 })", params: 'at (actor or point), height (m)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H;
    const p = typeof o.at === 'string' ? (() => { const S = X.get(o.at).skel; return S.pel; })() : o.at;
    const d0 = X.rel(X.headingTo(p));
    const G = M.guardFeet(X, d0 - 0.2);
    const dist = Math.hypot(p[0] - X.x0, p[2] - X.z0);
    const ext = Math.min(Math.max(dist - 0.1, 0.45), 0.85);
    const hy = o.height || 0.9;
    const ax = M.axes(d0), w = B.stanceHalf;
    const at = (f, s) => [ax.F[0] * f + ax.R[0] * s, ax.F[1] * f + ax.R[1] * s];
    const guard = M.P.guard(B, { twist: 0.15 });
    return {
      dur: 1.45,
      root: [{ t: 0.05, f: 0, s: 0, th: 0 }, { t: 0.22, f: 0, s: 0, th: d0 - 0.2, e: 'io' }, { t: 0.62, f: 0.04, s: 0, th: d0, e: 'io' }],
      steps: [
        { foot: 0, t0: 0.02, t1: 0.2, to: at(0.12, -w * 1.0), th: d0 - 0.1, lift: 0.025 },
        { foot: 1, t0: 0.06, t1: 0.22, to: at(-0.24, w * 1.2), th: d0 - 0.4, lift: 0.025 },
        // chamber: the foot comes up under the knee
        { foot: 1, t0: 0.34, t1: 0.52, to: at(0.08, w * 0.6), y: 0.34 * hy / 0.9 + 0.08, th: d0, lift: 0.04, pOff: 0.5, pStrike: 0.3, hold: 0.3 },
        // extension: heel drives to the target
        { foot: 1, t0: 0.52, t1: 0.62, to: at(ext, w * 0.4), y: hy - 0.06, th: d0, lift: 0.0, pOff: 0.3, pStrike: -1.25, hold: -1.25 },
        // re-chamber
        { foot: 1, t0: 0.74, t1: 0.88, to: at(0.16, w * 0.6), y: 0.36 * hy / 0.9 + 0.08, th: d0, lift: 0.0, pOff: -1.2, pStrike: 0.2, hold: 0.2 },
        // set down a step forward
        { foot: 1, t0: 0.88, t1: 1.04, to: at(0.3, w * 1.1), th: d0 - 0.25, lift: 0.02, pOff: 0.2, pStrike: -0.15 },
      ],
      keys: [
        { t: 0.24, c: guard, e: 'io' },
        { t: 0.4, c: { ph: B.stand - 0.06 * H, pitch: 0.18, bend: 0.12, twist: 0.05 }, e: 'io' },      // weight onto the front foot
        { t: 0.55, c: { ph: B.stand - 0.03 * H, pitch: -0.08, bend: 0.06, pf: 0.0, lFlex: 0.9, rFlex: 0.5, rElb: 1.6 }, e: 'io' },
        { t: 0.62, c: { ph: B.stand - 0.02 * H, pf: 0.1, pitch: -0.3, bend: -0.05, nod: 0.3, rFlex: 0.2, rAbd: 0.45, rElb: 1.2, lFlex: 1.0, lElb: 1.9 }, e: 'out3' },   // impact
        { t: 0.74, c: { pf: 0.08, pitch: -0.25 }, e: 'lin' },
        { t: 0.9, c: { ph: B.stand - 0.05 * H, pf: 0.1, pitch: 0.12, bend: 0.1, nod: 0.12 }, e: 'io' },
        { t: 1.2, c: Object.assign({}, guard, { pf: 0.2 }), e: 'io' },
      ],
    };
  }));
})();
