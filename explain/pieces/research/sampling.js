/* EXPLAIN.sampling.draw(ctx,V,{p,t,labels,highlight,N:48,n:12,seed:8,draw:1,title}).
   highlight:population|sample|chance. draw:0..1 moves selected IDs into the sample;
   N 4..80, n 1..N, uniform sampling without replacement via seeded shuffle.
   EXPLAIN.sampling.select(N,n,seed) returns selected zero-based IDs. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  function select(N, n, seed) { N = H.int(N, 48, 4, 80); return H.sample(N, H.int(n, 12, 1, N), H.int(seed, 8, 0, 2147483647)); }
  H.register('sampling', function (ctx, S) {
    const N = H.int(S.N, 48, 4, 80), n = H.int(S.n, 12, 1, N), ids = select(N, n, S.seed), d = F.ease.inOut(F.clamp(H.num(S.draw, 1)));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Population and random sample', 'Equal selection chances; no replacement')));
    window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 55, 165, 480, 390, C.indigo))); window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 745, 165, 480, 390, C.tealDk)));
    for (let i = 0; i < N; i++) H.item(ctx, S, i, N, 90 + (i % 10) * 45, 200 + Math.floor(i / 10) * 44, () => {
      const x = 90 + (i % 10) * 45, y = 200 + Math.floor(i / 10) * 44, k = ids.indexOf(i);
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, 10, k >= 0 ? C.coral : C.tealLt, k >= 0 && d > 0.01)));
      if (k >= 0) {
        const tx = 780 + (k % 10) * 45, ty = 200 + Math.floor(k / 10) * 44;
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, F.lerp(x, tx, d), F.lerp(y, ty, d), 10, C.coral)));
      }
    });
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('chance'), 'edge', () => (H.arrow(ctx, S, 'chance', [[560, 345], [720, 345]], 1, 3)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('population'), 'label', () => (H.nameCall(ctx, S, 'population', 290, 555, 70, 592, 'Population: ' + N)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('sample'), 'label', () => (H.nameCall(ctx, S, 'sample', 980, 555, 760, 592, 'Sample: ' + n)));
    window.EXPLAIN.parts.leaf(ctx, "label-note", 'label', () => (H.note(ctx, S, 'Each member has chance n / N = ' + H.fmt(n / N, 3) + ' of selection.\nRandom sampling differs from random treatment assignment.')));
  }, { select });
})();
