/* EXPLAIN.normalDistribution.draw(ctx,V,{p,t,labels,highlight:1,alpha,mu:0,sigma:1}).
   highlight:1|2|3 standard deviations. Continuous normal density, not counts.
   Plot shows mu +/- 4 sigma; brackets refer to the FULL normal distribution.
   pdf(x,mu,sigma) exposes density; the empirical rule is not for all data. */
(function () {
  'use strict'; const C = FLAT.C, H = EXPLAIN.math;
  const pdf = (x, mu = 0, sigma = 1) => sigma > 0 ? Math.exp(-0.5*((x-mu)/sigma)**2)/(sigma*Math.sqrt(2*Math.PI)) : NaN;
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return;
    const mu = H.limit(o.mu, 0, -100, 100), sigma = H.limit(o.sigma, 1, 0.1, 20), k = H.integer(o.highlight, 1, 1, 3), fn = x => pdf(x,mu,sigma);
    const g = H.plot({ x: 145, y: 190, w: 740, h: 290, xmin: mu-4*sigma, xmax: mu+4*sigma, ymax: fn(mu)*1.15 });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'The normal distribution', 'μ = mean; σ = standard deviation. Probability is area.')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx, s, g, [-3,-2,-1,0,1,2,3].map(z=>mu+z*sigma), [0], { y: 'density' })));
    window.EXPLAIN.parts.fragment(ctx, "probability", 'region', null, () => (H.area(ctx, s, g, fn, mu-k*sigma, mu+k*sigma, C.teal)));
    window.EXPLAIN.parts.fragment(ctx, "density", 'region', null, () => (H.curve(ctx, s, g, fn, C.tealLt)));
    for (let j = 1; j <= 3; j++) { const _partC1175 = window.EXPLAIN.parts.begin(ctx, 'sigma-'+j, 'region', undefined); try {
      const y = 558 + (j-1)*44, col = j === k ? C.amber : C.blueLt;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[g.X(mu-j*sigma),y-10],[g.X(mu-j*sigma),y],[g.X(mu+j*sigma),y],[g.X(mu+j*sigma),y-10]], col, 2, window.EXPLAIN.parts.progress(s.p))));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, g.X(mu)-83, y-32, 166, 38, C.navy, 1, 10)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, ['≈ 68%','≈ 95%','≈ 99.7%'][j-1], g.X(mu), y, { align:'center', color:col })));
    } finally { window.EXPLAIN.parts.end(_partC1175); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx, s, { x:g.X(mu), y:g.Y(fn(mu)), lx:950, ly:220, text:'Symmetric', sub:'mean = median' })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'Within ±' + k + 'σ', 950, 400)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, ['68.27%','95.45%','99.73%'][k-1], 950, 455, { color:C.amber })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, '68–95–99.7 rule: approximate, for normal distributions.'))); ctx.restore();
  }
  H.register('normalDistribution', { draw, pdf });
})();
