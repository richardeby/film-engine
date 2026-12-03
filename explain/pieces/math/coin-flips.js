/* EXPLAIN.coinFlips.draw(ctx,V,{p,t,labels,highlight,alpha,pHeads:0.5,
   seed:19,trials:1000,cursor}). Seeded independent Bernoulli model, n<=5000.
   sequence(o) -> {flips,heads,frequencies,pHeads,trials}, fixed prefix per seed.
   cursor selects 1..trials (default clamp(floor(t*100),1,trials)).
   highlight:'target'|'sample'. LLN does not imply monotonic convergence. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  function sequence(o = {}) {
    const trials = H.integer(o.trials, 1000, 1, 5000), pHeads = H.limit(o.pHeads, 0.5, 0, 1), R = F.rng(H.integer(o.seed, 19, 0, 2147483647));
    const flips = [], heads = [], frequencies = []; let n = 0;
    for (let i = 0; i < trials; i++) { const h = R() < pHeads ? 1 : 0; flips.push(h); n += h; heads.push(n); frequencies.push(n / (i+1)); }
    return { trials, pHeads, flips, heads, frequencies };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return; const d = sequence(o), n = H.integer(o.cursor, Math.floor(s.t * 100), 1, d.trials);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Many flips: the running proportion', 'Law of large numbers — an independent, fixed-probability model')));
    for (let i = 0; i < Math.min(12, n); i++) { const _partC1193=window.EXPLAIN.parts.begin(ctx,'flip-'+(i+1),'cell',undefined); try {H.group(ctx, s, i, 12, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 85 + i*74, 145, 58, 58, d.flips[i] ? C.teal : C.blue, 1, 29)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, d.flips[i] ? 'H' : 'T', 114 + i*74, 187, { align: 'center' })));
    });} finally {window.EXPLAIN.parts.end(_partC1193);}}
    const g = H.plot({ x: 130, y: 280, w: 760, h: 270, xmax: Math.max(2, d.trials), ymax: 1 });
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx, s, g, [0, d.trials/2, d.trials], [0, 0.5, 1], { x: 'flips', y: 'heads / flips' })));
    window.EXPLAIN.parts.fragment(ctx, "target", 'region', null, () => (H.line(ctx, [[g.x,g.Y(d.pHeads)],[g.x+g.w,g.Y(d.pHeads)]], window.EXPLAIN.parts.hot(null, s.highlight === 'target') ? C.coral : C.blueLt, 3, window.EXPLAIN.parts.progress(s.p))));
    const pts = d.frequencies.slice(0,n).map((f,i)=>[g.X(i+1),g.Y(f)]);
    H.clip(ctx, g, () => window.EXPLAIN.parts.fragment(ctx, "sample", 'region', null, () => (H.line(ctx, pts, window.EXPLAIN.parts.hot(null, s.highlight === 'sample') ? C.coral : C.amber, 3, window.EXPLAIN.parts.progress(H.phase(s,1,2))))));
    window.EXPLAIN.parts.fragment(ctx, "sample", 'region', null, () => (H.dot(ctx, g.X(n), g.Y(d.frequencies[n-1]), C.amber, s)));
    window.EXPLAIN.parts.fragment(ctx, "sample", 'region', null, () => (H.text(ctx, s, 'n = ' + n, 950, 280)));
    window.EXPLAIN.parts.fragment(ctx, "sample", 'region', null, () => (H.text(ctx, s, d.heads[n-1] + ' heads', 950, 340)));
    window.EXPLAIN.parts.fragment(ctx, "sample", 'region', null, () => (H.text(ctx, s, H.fmt(d.frequencies[n-1]*100,1) + '%', 950, 400, { color: C.amber, size: 44 })));
    window.EXPLAIN.parts.fragment(ctx, "target", 'region', null, () => (H.text(ctx, s, 'Target', 950, 485, { color: C.blueLt })));
    window.EXPLAIN.parts.fragment(ctx, "target", 'region', null, () => (H.text(ctx, s, H.fmt(d.pHeads*100) + '%', 950, 537, { color: C.blueLt })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'One seeded run; the error need not shrink at every step.'))); ctx.restore();
  }
  H.register('coinFlips', { draw, sequence });
})();
