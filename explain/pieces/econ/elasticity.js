/* EXPLAIN.elasticity.draw(ctx,V,{p,t,labels,highlight,u,price0:10,price1:12,
   quantity0:100,elasticities:[2,.5],examples:['One brand','Table salt']}).
   Two constant-elasticity demands Q=Q0*(P/P0)^(-e), identical axes.
   u drives price, highlight: elastic | inelastic. Coefficients are illustrative
   point-elasticity magnitudes, NOT empirical estimates or midpoint measures.
   calculate(o) exposes endpoint Q and percent changes. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const p0 = K.num(o.price0, 10), p1 = K.num(o.price1, 12), q0 = K.num(o.quantity0, 100);
    const es = o.elasticities === undefined ? [2, 0.5] : o.elasticities;
    if (!(p0 > 0 && p1 > 0 && q0 > 0) || !Array.isArray(es) || es.length !== 2 || !es.every((e) => Number.isFinite(e) && e > 0))
      return { valid: false, reason: 'Use positive prices, quantities and two elasticities.' };
    const p = F.lerp(p0, p1, K.unit(o.u));
    const cases = es.map((e) => ({ e, q: q0 * Math.pow(p / p0, -e),
      priceChange: p / p0 - 1, quantityChange: Math.pow(p / p0, -e) - 1 }));
    if (!cases.every((z) => Number.isFinite(z.q) && Number.isFinite(z.quantityChange))) return { valid: false, reason: 'The quantity response exceeds the numeric range.' };
    return { valid: true, p0, p1, q0, p, cases };
  }
  function draw(ctx, V, o = {}) {
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Demand elasticity', m.reason);
    if (!H.begin(ctx, V, o, 'Demand elasticity', 'Responsiveness to price; both charts use the same scales')) return;
    const examples = Array.isArray(o.examples) ? o.examples : ['One brand', 'Table salt'];
    m.cases.forEach((z, i) => window.EXPLAIN.parts.part(ctx,String(z.e>1?'elastic':z.e<1?'inelastic':'unit-elastic'),'group',()=> (H.item(ctx, o, i, 2, () => {
      const x = 56 + i * 640, col = i ? C.tealLt : C.blueLt;
      const name = z.e > 1 ? 'Elastic' : z.e < 1 ? 'Inelastic' : 'Unit elastic';
      H.text(ctx, name + ': |Ed| = ' + H.fmt(z.e, 1), x, 180, o, { color: col });
      const g = H.axes(ctx, { x: x + 84, y: 235, w: 390, h: 230,
        xmin: 0, xmax: Math.max(m.q0 * 1.6, ...m.cases.map((c) => c.q * 1.1)), ymin: 0, ymax: Math.max(m.p0, m.p1) * 1.25,
        xticks: [0, m.q0], yticks: [0, m.p0] }, o);
      H.text(ctx, 'P', x + 20, 230, o); H.text(ctx, 'Q', x + 510, 478, o);
      const data = [];
      for (let k = 0; k <= 80; k++) { const p = m.p0 * 0.55 + (g.b.ymax - m.p0 * 0.55) * k / 80; data.push([m.q0 * Math.pow(p / m.p0, -z.e), p]); }
      H.series(ctx, g, data, col, o);
      const a = g.point(m.q0, m.p0), b = g.point(z.q, m.p);
      H.dot(ctx, a, C.amber, o); H.dot(ctx, b, C.coral, o, H.on(o, i ? 'inelastic' : 'elastic'));
      H.arrow(ctx, [a, b], o, C.coral);
      H.annotation(ctx, 'P ' + H.fmt(m.p0) + ' → ' + H.fmt(m.p, 1) + ' (' + H.pct(z.priceChange) + ')', x, 552, o);
      H.annotation(ctx, 'Q ' + H.fmt(m.q0) + ' → ' + H.fmt(z.q, 1) + ' (' + H.pct(z.quantityChange) + ')', x, 601, o);
      H.callout(ctx, g.point(m.q0 * 1.3, m.p0 / Math.pow(1.3, 1 / z.e)), x + 190, 220,
        String(examples[i] || 'Illustrative good'), null, o, col);
    }))));
    H.end(ctx, o, 'Illustrative coefficients; substitutes and time horizon matter.');
  }
  K.register('elasticity', { draw, calculate });
})();
