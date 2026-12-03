/* riseFromProne: from lying on the belly back to standing.
   MOVES.riseFromProne({ speed = 1 })
   Hands under the shoulders, a push-up, the knees come under the hips, up onto the right knee
   with the left foot planted forward, then stand with nose over toes. The rifle comes off the
   back to low ready at the end. */
(function () {
  const M = MOVES, V = M.V;
  M.def('riseFromProne', { group: 1, call: 'riseFromProne({ speed:1 })', params: 'speed (time scale, 1 = 1.9 s)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, k = 1 / (o.speed || 1), T = (t) => t * k;
    const w = B.stanceHalf;
    const ground = (f, s) => X.pt(f, s, 0.03 * H);
    X.mx.prone = false;
    // feet are ~0.9 m behind the root; they step forward under the body as it rises
    const lp = X.plants[0], rp = X.plants[1];
    return {
      dur: T(2.0),
      steps: [
        { foot: 1, t0: T(0.55), t1: T(0.85), to: [rp.f + 0.42, rp.s], th: rp.th, lift: 0.03, pOff: 1.3, pStrike: 1.3, hold: 1.3 },
        { foot: 0, t0: T(0.85), t1: T(1.15), to: [-0.38 + 0.6, -w], th: lp.th, lift: 0.08, pOff: 1.2, pStrike: -0.1, hold: 0 },
        { foot: 1, t0: T(1.45), t1: T(1.75), to: [-0.36 + 0.6, w], th: rp.th, lift: 0.07, pOff: 1.0, pStrike: -0.1, hold: 0 },
      ],
      keys: [
        { t: T(0.3), c: { lIK: 1, rIK: 1, lT: ground(0.24, -0.15 * H), rT: ground(0.26, 0.15 * H), ph: 0.09 * H, pitch: 1.45, nod: -0.9 }, e: 'io' },
        // push-up: chest rises, hips follow
        { t: T(0.6), c: { ph: 0.2 * H, pf: -0.05, pitch: 1.05, bend: 0.2, nod: -0.5 }, e: 'io' },
        // knees under the hips
        { t: T(0.9), c: { ph: 0.28 * H, pf: -0.38, pitch: 0.7, bend: 0.3, nod: -0.3 }, e: 'io' },
        // up on the right knee, left foot forward, hands off the ground
        { t: T(1.25), c: { ph: 0.3 * H, pf: -0.2, pitch: 0.35, bend: 0.25, nod: -0.05, lIK: 0, rIK: 0, lFlex: 0.6, lElb: 1.0, rFlex: 0.4, rElb: 0.8 }, e: 'io' },
        // stand: nose over toes, then up
        { t: T(1.55), c: { ph: 0.42 * H, pf: 0.0, pitch: 0.5, bend: 0.3, nod: -0.2 }, e: 'in' },
        { t: T(1.85), c: M.P.stand(B, { ph: B.stand - 0.015 * H, pf: 0.24 }), e: 'out' },
        { t: T(2.0), c: M.P.stand(B, { pf: 0.24 }), e: 'io' },
      ],
      wpn: (tl) => (tl < T(1.7) ? { mode: 'back' } : { mode: 'low' }),
    };
  }));
})();
