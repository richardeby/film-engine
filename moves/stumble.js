/* stumble: thrown off balance, a few hurried uneven steps, recovers and stands.
   MOVES.stumble({ dir: 'forward' | 'back' | 'left' | 'right', steps = 3, dist })
   The body is thrown first (the hips lag, the chest goes), the feet chase it with quick short
   steps that slow down, the arms fling out and windmill for balance, the head snaps then levels,
   a dip on each landing, then a breath. dist defaults: forward 1.0, back 0.8, sideways 0.6 m. */
(function () {
  const M = MOVES, V = M.V, { smooth, lerp } = SE;
  M.def('stumble', { group: 3, call: "stumble({ dir:'forward', steps:3 })", params: 'dir (forward|back|left|right), steps (2-5), dist (m)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, w = B.stanceHalf, st = M.P.stand(B);
    const dir = o.dir || 'forward', n = o.steps || 3;
    const dist = o.dist || (dir === 'forward' ? 1.0 : dir === 'back' ? 0.8 : 0.6);
    const v = { forward: [1, 0], back: [-1, 0], left: [0, -1], right: [0, 1] }[dir];
    // hurried first, slowing: step intervals
    const iv = [0.16, 0.19, 0.23, 0.28, 0.33].slice(0, n);
    const ts = []; let tt = 0.08; for (const d of iv) { ts.push(tt); tt += d; }
    let tEnd = tt + 0.05;
    const rootU = (t) => 1 - Math.pow(1 - Math.min(Math.max((t - 0.03) / (tEnd - 0.03), 0), 1), 2.2);
    const at = (t) => [v[0] * dist * rootU(t), v[1] * dist * rootU(t)];
    // first foot: the one on the side of the motion (sideways) or the one behind (forward / back)
    const pl = X.plants;
    let i;
    if (v[1] !== 0) i = v[1] > 0 ? 1 : 0;
    else i = (pl[0].f - pl[1].f) * v[0] <= 0 ? 0 : 1;
    // coming out of a run: a foot may still be in the air; start with the foot that lands first
    const free = [M.places.footFree(X, 0), M.places.footFree(X, 1)];
    if (free[0] > 0 || free[1] > 0) i = free[0] <= free[1] ? 0 : 1;
    const delay = Math.max(0, free[i] - ts[0] + 0.02, free[1 - i] - (ts[1] || 1) + 0.02);
    for (let k = 0; k < ts.length; k++) ts[k] += delay;
    tEnd += delay;
    const steps = [];
    for (let k = 0; k < n; k++) {
      const last = k === n - 1;
      const te = ts[k] + iv[k] * 0.82;
      const r = at(last ? tEnd : te + iv[k] * 0.3);
      const sd = i ? 1 : -1;
      // uneven: sideways steps cross a little, forward steps land a bit wide
      const wid = w * (v[1] !== 0 ? (k % 2 ? 0.7 : 1.35) : (last ? 1 : 1.25));
      steps.push({ foot: i, t0: ts[k], t1: last ? Math.max(te, ts[k] + 0.2) : te, to: [r[0], r[1] + sd * wid], th: (v[1] !== 0 ? 0.12 * sd : 0), lift: 0.03 + 0.012 * (n - k), pStrike: v[0] < 0 ? 0.15 : -0.15 });
      i = 1 - i;
    }
    // the last foot closes up
    const rEnd = at(tEnd);
    steps.push({ foot: i, t0: tEnd - 0.02, t1: tEnd + 0.22, to: [rEnd[0] + (v[0] < 0 ? 0.04 : -0.04), rEnd[1] + (i ? 1 : -1) * w], th: 0, lift: 0.03 });
    // body: thrown, then rights itself; arms fling and windmill
    const lean = (k) => {
      if (dir === 'forward') return { pitch: 0.55 * k, bend: 0.3 * k, nod: -0.45 * k };
      if (dir === 'back') return { pitch: -0.32 * k, bend: -0.28 * k, nod: 0.42 * k };
      const s = v[1];
      return { side: 0.34 * s * k, roll: 0.12 * s * k, pitch: 0.12 * k, nod: 0.1 * k, tilt: -0.25 * s * k };
    };
    const armsA = dir === 'back' ? { lFlex: 1.5, rFlex: 1.25, lAbd: 0.55, rAbd: 0.65, lElb: 0.45, rElb: 0.6 }
      : dir === 'forward' ? { lFlex: 1.2, rFlex: 0.9, lAbd: 0.75, rAbd: 0.85, lElb: 0.5, rElb: 0.4 }
        : (v[1] > 0 ? { lFlex: 0.9, lAbd: 1.25, lElb: 0.5, rFlex: 0.4, rAbd: 1.05, rElb: 0.35 } : { rFlex: 0.9, rAbd: 1.25, rElb: 0.5, lFlex: 0.4, lAbd: 1.05, lElb: 0.35 });
    const armsB = dir === 'back' ? { lFlex: 0.6, rFlex: 1.7, lAbd: 0.95, rAbd: 0.4 }
      : dir === 'forward' ? { lFlex: 0.4, rFlex: 1.5, lAbd: 1.1, rAbd: 0.55 }
        : { lFlex: 1.3, rFlex: 1.3, lAbd: 0.7, rAbd: 0.7 };
    const keys = [
      { t: 0.1, c: Object.assign({}, st, lean(0.85), armsA, { ph: B.stand - 0.03 * H }), e: 'out3' },
      { t: ts[1] || 0.3, c: Object.assign({}, lean(1.0), armsB, { ph: B.stand - 0.07 * H }), e: 'io' },
      { t: ts[Math.min(2, n - 1)] + 0.08, c: Object.assign({}, lean(0.6), armsA, { ph: B.stand - 0.05 * H, lElb: 0.9, rElb: 0.8 }), e: 'io' },
      { t: tEnd, c: Object.assign({}, lean(0.15), { ph: B.stand - 0.06 * H, lFlex: 0.5, rFlex: 0.45, lAbd: 0.45, rAbd: 0.4, lElb: 0.6, rElb: 0.6 }), e: 'io' },
      { t: tEnd + 0.55, c: Object.assign({}, st, { ph: B.stand - 0.015 * H, pitch: 0.1, bend: 0.12, nod: 0.12, lFlex: 0.15, rFlex: 0.12, lElb: 0.35, rElb: 0.3 }), e: 'io' },
    ];
    return {
      dur: tEnd + 0.9, breathe: 1.4, breatheFrom: tEnd + 0.3, breathT: 1.3, steps, keys,
      root: [{ t: 0.03, f: 0, s: 0 }].concat([0.15, 0.3, 0.45, 0.6, 0.8, 1.0].map((u) => { const t = 0.03 + (tEnd - 0.03) * u; const r = at(t); return { t, f: r[0], s: r[1], e: 'lin' }; })),
      post: (c, tl) => {
        // a dip on each landing
        for (const s of steps) { const d = tl - s.t1; if (d > -0.02 && d < 0.16) c.ph -= 0.018 * H * Math.sin(Math.PI * Math.min(Math.max(d + 0.02, 0) / 0.18, 1)); }
      },
    };
  }));
})();
