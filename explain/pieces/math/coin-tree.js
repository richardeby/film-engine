/* EXPLAIN.coinTree.draw(ctx,V,{p,t,labels,highlight:'HH',alpha,pHeads:0.5}).
   Two independent flips, same probability each flip. highlight HH|HT|TH|TT.
   outcomes(pHeads) returns joint probabilities; no assertion of fair coins
   when pHeads differs from 0.5. Branches are symbolic, not length-scaled. */
(function () {
  'use strict'; const C = FLAT.C, H = EXPLAIN.math;
  function outcomes(pHeads = 0.5) {
    const p = H.limit(pHeads, 0.5, 0, 1), q = 1 - p;
    return [{ name: 'HH', value: p*p }, { name: 'HT', value: p*q }, { name: 'TH', value: q*p }, { name: 'TT', value: q*q }];
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return; const p = H.limit(o.pHeads, 0.5, 0, 1), data = outcomes(p);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Two coin flips: multiply along each path', 'Independent flips; H = heads, T = tails.')));
    const root = [130, 375], mid = [[480, 250], [480, 510]], leaves = [[870, 185], [870, 315], [870, 445], [870, 575]];
    mid.forEach((q, i) => { const _partC993 = window.EXPLAIN.parts.begin(ctx, i?'T':'H', 'edge', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [root, q], C.teal, 6, window.EXPLAIN.parts.progress(H.phase(s, i, 4)))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, (i ? 'T: ' : 'H: ') + H.fmt(i ? 1-p : p), 270, i ? 500 : 250, { align: 'center', color: C.tealLt })));
    } finally { window.EXPLAIN.parts.end(_partC993); } });
    data.forEach((d, i) => { const _partC1211 = window.EXPLAIN.parts.begin(ctx, d.name, 'node', undefined); try {
      const hi = window.EXPLAIN.parts.hot(null, s.highlight === d.name);
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [mid[Math.floor(i/2)], leaves[i]], hi ? C.coral : C.blue, 6, window.EXPLAIN.parts.progress(H.phase(s, i + 1, 5)))));
      H.group(ctx, s, i + 1, 5, () => window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, leaves[i][0], leaves[i][1], hi ? C.coral : C.amber, s))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, (i % 2 ? 'T: ' : 'H: ') + H.fmt(i % 2 ? 1-p : p), 675, leaves[i][1] - 22, { align: 'center', color: C.blueLt })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, d.name + ': ' + H.fmt(d.value, 4), 920, leaves[i][1] + 12, { color: hi ? C.coral : C.text })));
    } finally { window.EXPLAIN.parts.end(_partC1211); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, p === 0.5 ? 'Fair coins: each path has probability 1/2 × 1/2 = 1/4.' : 'Path probabilities multiply; the four outcomes sum to 1.'))); ctx.restore();
  }
  H.register('coinTree', { draw, outcomes });
})();
