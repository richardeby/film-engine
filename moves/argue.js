/* argue: two people having it out (two people).
   const g = MOVES.argue({ a: 'A', b: 'B', dur = 4.4, heat = 1 });  A's perf: g.A   B's perf: g.B
   They should face each other 1 - 1.6 m apart. The floor passes back and forth in turns of about
   1.1 s (A first): the speaker leans in, chops and jabs toward the other's chest, steps in on his
   first turn; the other leans back, opens his arms ("what?") or shakes his head, then snaps back
   in on his own turn. Ends squared up, glaring. Both look at each other's face throughout. */
(function () {
  const M = MOVES, V = M.V, D = M.drama, TAU = Math.PI * 2;
  function side(X, other, first, o, L) {
    const B = X.B, H = X.H, heat = o.heat || 1, dur = o.dur || 4.4;
    const turn = 1.1 / Math.min(heat, 1.4) * (heat > 1 ? 0.9 : 1);
    const look = D.head(X.W, other);
    const base = D.relax(B, { lookW: 1, lookAt: look, pitch: 0.06, ph: B.stand - 0.012 * H });
    const keys = [{ t: 0.2, c: Object.assign({}, base) }];
    const r = SE.rng(Math.round(X.A.seed * 31 + (first ? 3 : 9)));
    const steps = [];
    const R = X.get(other), d = Math.hypot(R.root.x - X.x0, R.root.z - X.z0);
    let t = 0.25, k = 0, stepped = false;
    const shakes = [];
    while (t < dur - 0.4) {
      const mine = (k % 2 === 0) === first;
      const t1 = Math.min(t + turn, dur - 0.35);
      if (mine) {
        // speaking: lean in, sharp gestures (chops, a jab at the other's chest, both hands out)
        if (!stepped && d > 1.05) { const foot = r() < 0.5 ? 0 : 1; steps.push({ foot, t0: t + 0.02, t1: t + 0.24, rel: [Math.min(0.22, d - 0.95), 0], lift: 0.04 }); stepped = true; }
        const g = D.gestures(X, { dur: t1 - t, energy: 1.25 * heat, seed: Math.round(r() * 1e6), base: Object.assign({}, base, { pitch: 0.14, bend: 0.1, pf: 0.04 }), head: { turn: 0, nod: 0.02 }, lean: 0.1,
          vocab: ['chop', 'reach', 'chop', 'raise', 'present', 'chop', 'reach'] });
        for (const q of g) { q.t += t; delete q.c.turn; q.c.lookW = 1; }
        keys.push({ t: t + 0.12, c: { pitch: 0.16, bend: 0.12, pf: 0.06, shrugL: 0.012 * H, shrugR: 0.012 * H }, e: 'out' });
        g.forEach((q) => keys.push(q));
      } else {
        // taking it: lean back, arms open ("what?") or folded, head shake
        const opt = r();
        const c = opt < 0.5 ? { lFlex: 0.4, rFlex: 0.4, lAbd: 0.5, rAbd: 0.5, lElb: 1.5, rElb: 1.5, lTw: -0.6, rTw: -0.6 } : { lFlex: 0.15, rFlex: 0.15, lAbd: 0.15, rAbd: 0.15, lElb: 0.5, rElb: 0.5 };
        keys.push({ t: t + 0.18, c: Object.assign({ pitch: -0.06, bend: -0.03, pf: -0.03, shrugL: (opt < 0.5 ? 0.025 : 0.005) * H, shrugR: (opt < 0.5 ? 0.025 : 0.005) * H, lIK: 0, rIK: 0 }, c), e: 'out' });
        keys.push({ t: t1 - 0.1, c: { pitch: -0.02, pf: -0.02 }, e: 'io' });
        if (opt >= 0.5) shakes.push([t + 0.3, Math.min(t + 0.95, t1)]);
      }
      t = t1; k++;
    }
    keys.push({ t: dur, c: Object.assign({}, base, { pitch: 0.08, shrugL: 0.008 * H, shrugR: 0.008 * H }), e: 'io' });
    keys.sort((a, b) => a.t - b.t);
    return { keys, steps, dur, breathe: 1.4, breatheFrom: 0.2, breathT: 1.5,
      // head shakes ride on top of the look-at (it overrides turn), so shake the chest-relative turn after it
      post: (c, tl) => { for (const s of shakes) if (tl > s[0] && tl < s[1]) { const u = (tl - s[0]) / (s[1] - s[0]); c.lookW = 1 - 0.7 * Math.sin(Math.PI * u); c.turn = 0.28 * Math.sin(TAU * 2.6 * (tl - s[0])) * Math.sin(Math.PI * u); } } };
  }
  M.def('argue', { group: 2, call: "argue({ a:'A', b:'B', dur:4.4, heat:1 }) -> { A, B }", params: 'a, b (actor names), dur (s), heat (0.6-1.5)' }, (o) => {
    const L = M.link();
    const A = M.lead(L, M.act({}, (X) => side(X, o.b, true, o, L)));
    const Bseg = M.follow(L, M.act({}, (X) => side(X, o.a, false, o, L)));
    return { [o.a]: A, [o.b]: Bseg };
  });
})();
