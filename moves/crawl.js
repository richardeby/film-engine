/* crawl: the low (army) crawl on the belly, after goProne.
   MOVES.crawl({ dist = 1.5 (m), speed = 0.35 (m/s) })
   Alternating: one forearm reaches forward and plants, the opposite knee draws up beside the
   hip, then the body slides forward between the planted forearm and the pushing foot. Hands and
   feet are planted in the world while they push (nothing slides but the belly). Hips roll with
   the knee, the head stays up. */
(function () {
  const M = MOVES, V = M.V;
  M.def('crawl', { group: 1, call: 'crawl({ dist:1.5, speed:0.35 })', params: 'dist (m), speed (m/s)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H;
    const dist = o.dist || 1.5, v = o.speed || 0.35;
    const stride = 0.3, n = Math.max(2, Math.round(dist / stride));
    const T = stride / v;                     // seconds per half-cycle
    const prone = M.P.prone(B, { pitch: 1.5, nod: -1.05 });
    const handG = (f, s) => X.pt(f, s, 0.03 * H);
    // plans: hand plants and their move windows, foot steps, root slides
    const hands = [[], []], steps = [], root = [{ t: 0, f: 0, s: 0 }];
    const hf0 = 0.42;   // hand plant ahead of the root
    for (const i of [0, 1]) hands[i].push({ t: -1, p: handG(hf0, (i ? 1 : -1) * 0.12 * H) });
    for (let k = 0; k < n; k++) {
      const i = k % 2;                           // reaching hand: left first
      const t0 = k * T, f1 = (k + 1) * stride;
      hands[i].push({ t: t0 + 0.05, t1: t0 + T * 0.4, p: handG(hf0 + f1 + 0.05, (i ? 1 : -1) * 0.13 * H) });
      // the opposite knee draws up: that foot moves forward on the ground
      const ft = 1 - i, pl = X.plants[ft];
      steps.push({ foot: ft, t0: t0 + 0.05, t1: t0 + T * 0.45, to: [pl.f + f1 + 0.02, pl.s + (ft ? 1 : -1) * 0.04], th: pl.th, lift: 0.015, pOff: 1.3, pStrike: 1.3, hold: 1.3 });
      root.push({ t: t0 + T * 0.4, f: k * stride, s: 0 }, { t: t0 + T, f: f1, s: 0, e: 'io' });
    }
    // the other foot catches up at the end
    const last = 1 - ((n - 1) % 2), lp = X.plants[1 - last];
    steps.push({ foot: 1 - last, t0: n * T - T * 0.4, t1: n * T, to: [lp.f + n * stride, lp.s], th: lp.th, lift: 0.015, pOff: 1.3, pStrike: 1.3, hold: 1.3 });
    const handAt = (i, tl) => {
      const L = hands[i];
      let k = 0; for (let j = 0; j < L.length; j++) if (L[j].t <= tl) k = j;
      const cur = L[k], nx = L[k + 1];
      if (cur.t1 !== undefined && tl < cur.t1) {          // moving into this plant
        const prev = L[k - 1].p, u = M.EASE.io(M.clamp((tl - cur.t) / (cur.t1 - cur.t), 0, 1));
        const q = V.vlerp(prev, cur.p, u); q[1] += 0.06 * H * Math.sin(Math.PI * u); return q;
      }
      return cur.p;
    };
    const hint = (sd) => V.norm([X.fr.R[0] * sd * 0.6, -1, X.fr.R[2] * sd * 0.6]);
    return {
      dur: n * T + 0.2, steps, root, keys: [{ t: 0.2, c: prone }, { t: n * T + 0.2, c: prone }],
      post: (c, tl) => {
        const ph = (tl / T) % 2, k = Math.floor(tl / T), s = k % 2 ? 1 : -1, u = (tl / T) % 1;
        const draw = Math.sin(Math.PI * Math.min(u / 0.5, 1));
        c.roll += 0.14 * s * draw; c.twist += 0.1 * s * Math.sin(Math.PI * u); c.side += 0.06 * s * draw;
        c.ph += 0.008 * H * draw; c.nod += 0.05 * Math.sin(TAUx(ph));
        c.lIK = 1; c.rIK = 1; c.lT = handAt(0, tl); c.rT = handAt(1, tl); c.lHint = hint(-1); c.rHint = hint(1);
      },
      wpn: { mode: 'back' },
    };
  }));
  const TAUx = (p) => Math.PI * p;
})();
