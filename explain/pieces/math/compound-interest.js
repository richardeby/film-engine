/* EXPLAIN.mathCompoundInterest.draw(ctx,V,{p,t,labels,highlight,alpha,
   principal:100,rate:0.1,periods:5,cursor}). Fixed per-period rate; no payments.
   model(o) exposes total(n), simple(n). highlight:'compound'|'simple'.
   Money is rounded only for labels, never between periods. Illustration only. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  function model(o = {}) {
    const principal = H.limit(o.principal, 100, 1, 100000), rate = H.limit(o.rate, 0.1, 0, 1), periods = H.integer(o.periods, 5, 1, 20);
    return { principal, rate, periods, total: n => principal * (1 + rate) ** n, simple: n => principal * (1 + rate * n) };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return; const d = model(o);
    const n = F.clamp(H.num(o.cursor, s.t), 0, d.periods), g = H.plot({ x: 160, y: 215, w: 670, h: 330, xmax: d.periods, ymax: d.total(d.periods) * 1.1 });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Interest earns interest', '$' + H.fmt(d.principal) + ' at ' + H.fmt(d.rate * 100) + '% per period')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx, s, g, [0, d.periods], [0, d.principal, Math.round(d.total(d.periods))], { x: 'periods', y: 'balance ($)' })));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.curve(ctx, s, g, d.simple, window.EXPLAIN.parts.hot(null, s.highlight === 'simple') ? C.coral : C.blueLt)));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.curve(ctx, s, g, d.total, window.EXPLAIN.parts.hot(null, s.highlight === 'compound') ? C.coral : C.amber)));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.dot(ctx, g.X(n), g.Y(d.total(n)), C.amber, s)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "period-caption") ? H.text(ctx, s, 'At n = ' + H.fmt(n), 900, 220) : undefined)));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.text(ctx, s, 'Compound', 900, 300, { color: C.amber })));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.text(ctx, s, '$' + H.fmt(d.total(n)), 900, 352, { size: 40 })));
    window.EXPLAIN.parts.fragment(ctx, "simple", 'region', null, () => (H.text(ctx, s, 'Simple interest', 900, 440, { color: C.blueLt })));
    window.EXPLAIN.parts.fragment(ctx, "simple", 'region', null, () => (H.text(ctx, s, '$' + H.fmt(d.simple(n)), 900, 492, { size: 40 })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Fixed rate, no fees or payments; curves interpolate period balances.'))); ctx.restore();
  }
  H.register('mathCompoundInterest', { draw, model });
})();
