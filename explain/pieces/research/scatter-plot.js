/* EXPLAIN.scatterPlot.draw(ctx,V,{p,t,labels,highlight,data,r:0.8,n:32,seed:9,
   xLabel:'X',yLabel:'Y',title}). data:[[x,y],...], finite pairs, <=1000.
   Without data, example(r,n,seed) constructs a synthetic sample with EXACT Pearson
   r via orthogonal residuals. No fitted line/causality claimed. Constant r undefined.
   highlight:points. summarize(data) returns Pearson r (null if undefined). */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  function clean(v) { return H.arr(v, []).filter(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1])).slice(0, 1000).map(q => [q[0], q[1]]); }
  function example(r = 0.8, n = 32, seed = 9) {
    r = F.clamp(H.num(r, 0.8), -1, 1); n = H.int(n, 32, 4, 120); const R = F.rng(H.num(seed, 9));
    const x = Array.from({ length: n }, (_, i) => i - (n - 1) / 2), e = x.map(() => H.normal(R)), em = e.reduce((a, b) => a + b, 0) / n;
    const xx = x.reduce((a, b) => a + b * b, 0), proj = x.reduce((a, b, i) => a + b * (e[i] - em), 0) / xx;
    const residual = e.map((v, i) => v - em - proj * x[i]), norm = Math.hypot(...residual);
    return x.map((v, i) => [v / Math.sqrt(xx), r * v / Math.sqrt(xx) + Math.sqrt(1 - r * r) * residual[i] / norm]);
  }
  H.register('scatterPlot', function (ctx, S) {
    const data = S.data === undefined ? example(S.r, S.n, S.seed) : clean(S.data), r = H.pearson(data);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Scatter plot and correlation', S.data === undefined ? 'Constructed example; r is computed from these points' : 'Pearson r is computed from the supplied points')));
    if (!data.length) { window.EXPLAIN.parts.leaf(ctx, "label-no-finite-pairs", 'label', () => (H.text(ctx, S, 'No finite pairs', 100, 320))); return; }
    const xs = data.map(q => q[0]), ys = data.map(q => q[1]), xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
    const dx = xmax - xmin || 1, dy = ymax - ymin || 1, mx = x => 160 + (x - xmin) / dx * 680, my = y => 485 - (y - ymin) / dy * 290;
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[130, 165], [130, 515], [870, 515]], C.blueLt, 2)));
    data.forEach((q, i) => H.item(ctx, S, i, data.length, mx(q[0]), my(q[1]), () => window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, mx(q[0]), my(q[1]), 6, H.on(S, 'points') ? C.coral : C.tealLt)))));
    window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, H.str(S.xLabel, 'X'), 500, 600, { align: 'center' }))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, H.str(S.yLabel, 'Y'), 65, 155)));
    window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, H.fmt(xmin), 160, 556, { align: 'center' }))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, H.fmt(xmax), 840, 556, { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, S, 'r = ' + (r === null ? 'undefined' : r.toFixed(2)), 900, 270))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, S, 'n = ' + data.length, 900, 325)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('points'), 'label', () => (H.call(ctx, S, 'points', mx(data[0][0]), my(data[0][1]), 920, 440, 'One point', 'one pair')));
    window.EXPLAIN.parts.leaf(ctx, "label-r-describes-linear-association-not-causation-r-near-zero-can", 'label', () => (H.note(ctx, S, 'r describes linear association, not causation.\nr near zero can still hide a strong nonlinear relationship.')));
  }, { example, summarize: data => H.pearson(clean(data)) });
})();
