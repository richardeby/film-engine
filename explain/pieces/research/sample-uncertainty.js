/* EXPLAIN.sampleUncertainty.draw(ctx,V,{p,t,labels,highlight,sigma:12,sizes:[9,36,144],title}).
   highlight:0|1|2 (array or map supported). sampling distributions of sample means
   from an independent normal population with known SD sigma; all centered at 0.
   EXPLAIN.sampleUncertainty.se(sigma,n) is sigma/sqrt(n). */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  const se = (sigma, n) => sigma / Math.sqrt(n);
  H.register('sampleUncertainty', function (ctx, S) {
    const sigma = F.clamp(H.num(S.sigma, 12), 0.01, 10000), raw = H.arr(S.sizes, [9, 36, 144]), sizes = [0, 1, 2].map((i) => H.int(raw[i], [9, 36, 144][i], 1, 1000000));
    const ses = sizes.map(n => se(sigma, n)), max = Math.max(...ses), min = Math.min(...ses), scale = 420 / (4 * max);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Sample size and uncertainty', 'Sampling distributions of the mean; normal population')));
    sizes.forEach((n, i) => H.item(ctx, S, i, 3, 680, 205 + 135 * i, q => {
      const y = 265 + i * 135, col = H.on(S, i) ? C.coral : i % 2 ? C.blueLt : C.tealLt, points = [];
      for (let k = 0; k <= 120; k++) { const v = (k / 120 * 8 - 4) * max; points.push([710 + v * scale, y - H.pdf(v / ses[i]) / ses[i] * min * 185]); }
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[275, y], [1145, y]], C.dusk, 2))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, points, col, 4)));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, 'n = ' + n, 65, y - 32, { p: q }))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, 'SE = ' + H.fmt(ses[i]), 65, y + 13, { p: q })));
    }));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[710, 160], [710, 550]], C.amber, 2, [7, 7])));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('mean'), 'label', () => (H.call(ctx, S, 'mean', 710, 530, 835, 577, 'Population mean')));
    window.EXPLAIN.parts.leaf(ctx, "label-se-population-sd-n-four-times-n-halves-se-model-independent-", 'label', () => (H.note(ctx, S, 'SE = population SD / √n; four times n halves SE.\nModel: independent observations. More data cannot fix bias.')));
  }, { se });
})();
