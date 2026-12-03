/* jump: a two-footed jump and landing. Works on the flat, down off a ledge, or up onto one.
   MOVES.jump({ dist = 1.2, height = 0.35, side = 0, landY })
   - dist: how far forward (m); height: how high the pelvis rises above the take-off (m);
     landY: absolute height of the landing surface (default: the ground there). Take-off height
     comes from where the feet are planted, so a jump that starts on a ledge drops to the sand.
   Anticipation (the hips drop, the arms swing back), the drive (legs extend, heels rise, the
   arms swing up), a real ballistic flight (the pelvis follows the parabola, the knees tuck), and
   a landing that compresses in proportion to the drop, arms out front, then recovers. */
(function () {
  const M = MOVES, PL = M.places;
  M.def('jump', { group: 3, call: 'jump({ dist:1.2, height:0.35 })', params: 'dist (m), height (m), side (m), landY (absolute landing height)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, w = B.stanceHalf, st = M.P.stand(B), g = 9.81;
    const dist = o.dist === undefined ? 1.2 : o.dist, hgt = o.height === undefined ? 0.35 : o.height, side = o.side || 0;
    const y0 = Math.max(PL.footY(X, 0), PL.footY(X, 1));
    const y1 = o.landY !== undefined ? o.landY : X.pt(dist, side, 0)[1];
    const gy = X.gy;                                  // ph is measured from the ground under the root (flat sand)
    const tA = 0.4, tT = 0.56;                       // crouch bottom, take-off
    const P0 = y0 + B.stand + 0.015 * H, P1 = y1 + B.stand - 0.035 * H;
    const vz = Math.sqrt(2 * g * hgt), fallH = Math.max(P0 + hgt - P1, 0.01);
    const T = vz / g + Math.sqrt(2 * fallH / g), tL = tT + T;
    const pel = (t) => P0 + vz * (t - tT) - 0.5 * g * (t - tT) * (t - tT);
    const drop = Math.max(0, y0 - y1);
    const comp = Math.min(0.13 + 0.1 * (hgt + drop) / 0.5, 0.36) * H;
    const tuck = hgt + 0.1 + drop * 0.25;
    const keys = [
      { t: 0.1, c: Object.assign({}, st, { ph: y0 - gy + B.stand - 0.01 * H, pitch: 0.08, bend: 0.06, nod: 0.08, lFlex: -0.1, rFlex: -0.1 }), e: 'io' },
      // anticipation: the hips drop and go back, the chest folds over, the arms swing back
      { t: tA, c: { ph: y0 - gy + B.stand * 0.74, pf: -0.05, pitch: 0.55, bend: 0.32, nod: -0.45, lFlex: -1.45, rFlex: -1.38, lElb: 0.3, rElb: 0.28, lAbd: 0.18, rAbd: 0.18 }, e: 'io' },
      // the drive: the legs extend onto the toes, the arms throw forward and up
      { t: tT, c: { ph: P0 - gy, pf: 0.03, pitch: 0.3, bend: 0.12, nod: -0.22, lFlex: 1.55, rFlex: 1.45, lElb: 0.45, rElb: 0.42 }, e: 'in' },
    ];
    // flight: the pelvis on its parabola
    for (const k of PL.curve(tT + 0.04, tL, 0.04, (t) => {
      const u = (t - tT) / T;
      return { ph: pel(t) - gy, pitch: 0.22 + 0.12 * u, bend: 0.1 + 0.1 * u, nod: -0.15, lFlex: 1.5 - 0.45 * u, rFlex: 1.4 - 0.45 * u, lAbd: 0.2 + 0.2 * u, rAbd: 0.2 + 0.2 * u };
    })) keys.push(k);
    keys.push({ t: tL + 0.15, c: { ph: P1 - gy - comp + 0.035 * H, pf: 0.02, pitch: 0.55 + drop * 0.15, bend: 0.34, nod: -0.38, lFlex: 1.1, rFlex: 0.95, lAbd: 0.38, rAbd: 0.36, lElb: 0.5, rElb: 0.5 }, e: 'out' });
    keys.push({ t: tL + 0.3, c: { ph: P1 - gy - comp + 0.05 * H }, e: 'io' });
    keys.push({ t: tL + 0.72, c: Object.assign({}, st, { ph: y1 - gy + B.stand - 0.01 * H, pitch: 0.08, bend: 0.08, nod: 0.06, lFlex: 0.15, rFlex: 0.12, lElb: 0.35, rElb: 0.3 }), e: 'io' });
    return {
      dur: tL + 0.85, keys,
      steps: [
        { foot: 0, t0: tT - 0.01, t1: tL, to: [dist + 0.03, side - w * 1.15], y: y1, lift: tuck, pOff: 0.85, pStrike: 0.35, hold: 0 },
        { foot: 1, t0: tT + 0.02, t1: tL + 0.04, to: [dist - 0.04, side + w * 1.15], y: y1, lift: tuck, pOff: 0.85, pStrike: 0.35, hold: 0 },
      ],
      root: [{ t: tT - 0.08, f: 0.02, s: 0 }, { t: tL, f: dist, s: side, e: 'lin' }],
    };
  }));
})();
