/* ============================================================================
   crawlLow  [moves2-lab]  -  the low crawl, round 2 (the old `crawl` is left as it was,
   so its frames don't change; use this one).
   MOVES.crawlLow({ dist = 1.6 (m), speed = 0.34 (m/s), stride = 0.25 (m per pull) })
   After goProne. Same-side elbow and knee, as in a stealth game:
     - REACH: one forearm slides forward along the ground (the hand lifts a hand's height),
       and the knee on that side draws up OUT TO THE SIDE, the foot sliding up the ground;
       the spine bends toward that side, the hip on that side lifts and rolls.
     - PULL: the planted forearm pulls and the drawn-up leg pushes: the body slides forward
       one stride, belly on the ground, while the hand and foot stay planted in the world.
     - Then the other side. The head stays up, looking ahead, and bobs a little with each pull.
   The knees go out through the actor's kneeHint hook (an actor option, as in _drama's kneeUp,
   so no core change), only while this move runs. A slung rifle stays on the back.
   ========================================================================== */
(function () {
  const M = MOVES, V = M.V;
  function installKnees(A) {
    if (A._crawlKH) return;
    A._crawlKH = true;
    const prev = A.o.kneeHint;
    A.o.kneeHint = (t, A2) => {
      const b = prev ? prev(t, A2) : null;
      const k = A2.mx && A2.mx.crawlKH;
      if (!k || t < k.t0 || t > k.t1) return b;
      const h = k.fn(t);
      return b ? [V.add(b[0], h[0]), V.add(b[1], h[1])] : h;
    };
  }
  M.def('crawlLow', { group: 1, call: 'crawlLow({ dist: 1.6, speed: 0.34 })', params: 'dist (m), speed (m/s), stride (m per pull)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, A = X.A;
    const dist = o.dist || 1.6, v = o.speed || 0.34, stride = o.stride || 0.25;
    const n = Math.max(2, Math.round(dist / stride));
    const T = stride / v;                          // seconds per half-cycle (one side's reach and pull)
    const prone = M.P.prone(B, { pitch: 1.5, bend: -0.04, nod: -1.12 });
    // where the shoulders are now (forward of the root), so the forearms plant ahead of them
    const S0 = X.S0;
    const fsh = S0 ? (X.local(S0.shL)[0] + X.local(S0.shR)[0]) / 2 : 0.45;
    const handG = (f, s) => X.pt(f, s, 0.028 * H);
    const sOf = (i) => (i ? 1 : -1) * 0.13 * H;
    const hands = [[], []], steps = [], root = [{ t: 0, f: 0, s: 0 }];
    const a = 0.34;                                // a fresh plant: this far ahead of the shoulder
    const DRAW = 0.42;                             // how far a foot slides up when its knee draws up
    const footF = [X.plants[0].f, X.plants[1].f];
    // starting plants: where the hands are now (from goProne), as the first entries
    for (const i of [0, 1]) {
      const w = S0 ? S0.arms[i].wr : handG(fsh + 0.2, sOf(i));
      hands[i].push({ t: -1, p: [w[0], X.gy + 0.028 * H, w[2]] });
    }
    for (let k = 0; k < n; k++) {
      const i = k % 2, sd = i ? 1 : -1;            // left side first
      const t0 = k * T, fBody = (k + 1) * stride;   // the body after this pull
      // reach: the hand to a fresh plant ahead of the shoulder (as the body will be after this pull... minus one stride)
      hands[i].push({ t: t0 + 0.04, t1: t0 + T * 0.42, p: handG(fsh + a + k * stride, sOf(i)) });
      // the knee on the same side draws up: the foot slides DRAW forward along the ground (knee out to the side);
      // in the pull it pushes (planted) while the other foot drags along with the body (by the stride the first
      // time, then by stride - DRAW + stride, so each foot comes back to where it started relative to the hip)
      const pl = X.plants[i], po = X.plants[1 - i];
      footF[i] += DRAW;
      steps.push({ foot: i, t0: t0 + 0.06, t1: t0 + T * 0.44, to: [footF[i], pl.s + sd * 0.06], th: pl.th, lift: 0.012, pOff: 1.3, pStrike: 1.3, hold: 1.3 });
      footF[1 - i] += k === 0 ? stride : 2 * stride - DRAW;
      steps.push({ foot: 1 - i, t0: t0 + T * 0.47, t1: t0 + T * 0.98, to: [footF[1 - i], po.s], th: po.th, lift: 0.0, pOff: 1.3, pStrike: 1.3, hold: 1.3 });
      root.push({ t: t0 + T * 0.45, f: k * stride, s: 0 }, { t: t0 + T, f: fBody, s: 0, e: 'io' });
    }
    // the last drawn-up leg straightens back
    const last = (n - 1) % 2;
    footF[last] -= DRAW - stride;
    steps.push({ foot: last, t0: n * T + 0.02, t1: n * T + T * 0.32, to: [footF[last], X.plants[last].s], th: X.plants[last].th, lift: 0.006, pOff: 1.3, pStrike: 1.3, hold: 1.3 });
    const handAt = (i, tl) => {
      const L = hands[i];
      let k = 0; for (let j = 0; j < L.length; j++) if (L[j].t <= tl) k = j;
      const cur = L[k];
      if (cur.t1 !== undefined && tl < cur.t1) {
        const prev = L[k - 1].p, u = M.EASE.io(M.clamp((tl - cur.t) / (cur.t1 - cur.t), 0, 1));
        const q = V.vlerp(prev, cur.p, u); q[1] += 0.045 * H * Math.sin(Math.PI * u); return q;
      }
      return cur.p;
    };
    const fr = X.fr;
    const hint = (sd) => V.norm([fr.R[0] * sd - fr.F[0] * 0.3, -0.25, fr.R[2] * sd - fr.F[2] * 0.3]);   // the elbows out and back, on the ground
    const dur = n * T + T * 0.35;
    // the knees: out to the side, the drawn-up one most (world vectors added to the engine's knee hint)
    const kneeFn = (t) => {
      const tl = t - X.t0, k = Math.floor(tl / T), u = (tl / T) % 1, i = k % 2;
      const up = tl < 0 || k >= n ? 0 : Math.sin(Math.PI * Math.min(u / 0.7, 1));
      return [0, 1].map((j) => { const sd = j ? 1 : -1, w = 1.1 + (j === i ? 1.2 * up : 0.3); return [fr.R[0] * sd * w, 0.12 + (j === i ? 0.1 * up : 0), fr.R[2] * sd * w]; });
    };
    return {
      dur, steps, root, keys: [{ t: 0.2, c: prone }, { t: dur, c: prone }],
      begin: (A2, t) => { installKnees(A2); M.mx(A2).crawlKH = { t0: t, t1: t + dur, fn: kneeFn }; },
      post: (c, tl) => {
        const k = Math.min(Math.floor(tl / T), n - 1), sd = k % 2 ? 1 : -1, u = M.clamp(tl / T - k, 0, 1);
        const reach = Math.sin(Math.PI * Math.min(u / 0.5, 1));        // the reach and draw-up, then the pull
        const pull = u > 0.42 ? Math.sin(Math.PI * (u - 0.42) / 0.58) : 0;
        c.side += 0.2 * sd * reach;                                     // the spine bends toward the reaching side
        c.roll += 0.12 * sd * reach;                                    // that hip lifts
        c.twist += 0.08 * sd * reach;
        c.ph += 0.01 * H * reach;
        c.nod += -0.06 * pull + 0.03 * reach;                           // the head stays up, a small bob on the pull
        c.turn += -0.12 * sd * reach;                                   // and looks past the reaching arm a little
        c.lIK = 1; c.rIK = 1; c.lT = handAt(0, tl); c.rT = handAt(1, tl); c.lHint = hint(-1); c.rHint = hint(1);
      },
      wpn: { mode: 'back' },
    };
  }));
})();
