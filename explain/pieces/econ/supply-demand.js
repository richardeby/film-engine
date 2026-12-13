/* EXPLAIN.supplyDemand.draw(ctx,V,{p,t,labels,highlight,mode,u,...parameters}).
   mode: equilibrium | shift | movement | imbalance | shortage | surplus.
   Linear inverse curves P=a-bQ and P=c+dQ. Parameters demandIntercept=12,
   demandSlope=.1, supplyIntercept=0, supplySlope=.1, demandShift=2,
   supplyShift=0 (positive = upward inverse-curve shift), u=1, price=4,
   fromPrice=6, toPrice=8, lowPrice=4, highPrice=8, qMax=120, pMax=14.
   highlight: demand | supply | equilibrium. calculate(o) returns all values.
   p is entrance only; u drives the economic change without overshoot. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const a = K.num(o.demandIntercept, 12), b = K.num(o.demandSlope, 0.1);
    const c = K.num(o.supplyIntercept, 0), d = K.num(o.supplySlope, 0.1);
    const da = K.num(o.demandShift, 2) * K.unit(o.u), dc = K.num(o.supplyShift, 0) * K.unit(o.u);
    const qMax = K.num(o.qMax, 120), pMax = K.num(o.pMax, 14);
    const equilibrium = (aa, cc) => { const q = (aa - cc) / (b + d); return { q, p: cc + d * q }; };
    if (!(b > 0 && d > 0 && qMax > 0 && pMax > 0)) return { valid: false, reason: 'Slopes and axis maxima must be positive.' };
    const base = equilibrium(a, c), shifted = equilibrium(a + da, c + dc);
    if (![base.q, shifted.q, base.p, shifted.p, mProduct(a, b, qMax), mProduct(c, d, qMax)].every(Number.isFinite) ||
      base.q < 0 || shifted.q < 0 || base.p < 0 || shifted.p < 0) return { valid: false, reason: 'This example needs a finite nonnegative intersection.' };
    const atPrice = (p) => { const qd = Math.max(0, (a - p) / b), qs = Math.max(0, (p - c) / d); return { p, qd, qs, shortage: Math.max(0, qd - qs), surplus: Math.max(0, qs - qd) }; };
    return { valid: true, a, b, c, d, da, dc, qMax, pMax, base, shifted, atPrice };
  }
  const mProduct = (a, b, q) => a + b * q;
  function draw(ctx, V, o = {}) {
    const clock = K.unit(o.u) * 16, M = window.EXPLAIN.motion;
    // The time-controlled page already supplies u. Retain that driver and
    // separate the demand change, intersection search and returned reading.
    o = Object.assign({}, o, { p: 1, t: 16,
      u: o.mode === 'shift' ? F.smooth(F.seg(clock, 3.2, 6)) : o.u });
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Supply and demand', m.reason);
    const mode = o.mode || 'equilibrium', shifted = mode === 'shift', movement = mode === 'movement';
    if (!H.begin(ctx, V, o, 'Supply and demand', 'Price per unit; quantity per period')) return;
    const g = H.axes(ctx, { x: 140, y: 210, w: 540, h: 340, xmin: 0, xmax: m.qMax, ymin: 0, ymax: m.pMax,
      xticks: [0, m.qMax / 2, m.qMax], yticks: [0, m.pMax / 2, m.pMax] }, o);
    window.EXPLAIN.parts.fragment(ctx,String('axes'),'axis',null,()=> (H.text(ctx, 'Price', 60, 184, o))); window.EXPLAIN.parts.fragment(ctx,String('axes'),'axis',null,()=> (H.text(ctx, 'Quantity', 410, 635, o, { align: 'center' })));
    const line = (a, b) => [[0, a], [m.qMax, a + b * m.qMax]];
    window.EXPLAIN.parts.fragment(ctx,String('demand'),'region',null,()=> (H.series(ctx, g, line(m.a, -m.b), shifted ? F.rgba(C.blue, 0.55) : C.blue, o, shifted ? [9, 9] : [])));
    window.EXPLAIN.parts.fragment(ctx,String('supply'),'region',null,()=> (H.series(ctx, g, line(m.c, m.d), C.tealLt, o, shifted && m.dc !== 0 ? [9, 9] : [])));
    window.EXPLAIN.parts.fragment(ctx,String("demand"),'region',null,()=> (H.text(ctx, 'D0', 688, g.Y(Math.max(1, m.a - m.b * m.qMax)), o, { color: C.blueLt })));
    window.EXPLAIN.parts.fragment(ctx,String("supply"),'region',null,()=> (H.text(ctx, 'S0', 688, g.Y(Math.min(m.pMax, m.c + m.d * m.qMax)) + 12, o, { color: C.tealLt })));
    const base = g.point(m.base.q, m.base.p);
    window.EXPLAIN.parts.fragment(ctx,String('equilibrium'),'mark',null,()=> (H.dot(ctx, base, C.amber, o, H.on(o, 'equilibrium'))));
    if (shifted) {
      window.EXPLAIN.parts.fragment(ctx,String('shifted-demand'),'region',null,()=> (H.series(ctx, g, line(m.a + m.da, -m.b), C.blueLt, o)));
      if (m.dc !== 0) window.EXPLAIN.parts.fragment(ctx,String('shifted-supply'),'region',null,()=> (H.series(ctx, g, line(m.c + m.dc, m.d), C.teal, o)));
      window.EXPLAIN.parts.fragment(ctx,String("shifted-demand"),'region',null,()=> (H.text(ctx, 'D1', g.X(m.qMax * 0.84) + 8, g.Y(m.a + m.da - m.b * m.qMax * 0.84) - 14, o, { color: C.blueLt })));
      const next = g.point(m.shifted.q, m.shifted.p); window.EXPLAIN.parts.fragment(ctx,String('shifted-equilibrium'),'mark',null,()=> (H.dot(ctx, next, C.coral, o, true)));
      if (Math.hypot(next[0] - base[0], next[1] - base[1]) > .001) H.arrow(ctx, [base, next], Object.assign({}, o, { p: F.smooth(F.seg(clock, 3.2, 6)) }), C.coral);
      window.EXPLAIN.parts.fragment(ctx,String('shifted-equilibrium'),'mark',null,()=> (H.callout(ctx, next, 820, 220, 'Curve shift', 'Other determinants', o, C.coral)));
      const reading = F.smooth(F.seg(clock, 12, 13.3));
      H.annotationLines(ctx, ['New equilibrium', 'P: ' + H.fmt(m.base.p, 1) + ' → ' + H.fmt(F.lerp(m.base.p, m.shifted.p, reading), 1),
        'Q: ' + H.fmt(m.base.q, 1) + ' → ' + H.fmt(F.lerp(m.base.q, m.shifted.q, reading), 1)], 820, 380, o);
      H.text(ctx, 'Dashed: initial curves', 820, 574, o, { color: C.textDim });
      const q = m.qMax * .84;
      M.mover(ctx, clock, { start: 1.2, end: 3.2,
        path: [[810, 260], [750, 310], g.point(q, m.a - m.b * q)] });
      M.arrival(ctx, F.seg(clock, 3.2, 3.5), { x: g.X(q), y: g.Y(m.a - m.b * q), r: 36 });
      M.mover(ctx, clock, { start: 7, end: 9.4,
        path: [g.point(q, m.a + m.da - m.b * q), next] });
      M.arrival(ctx, F.seg(clock, 9.4, 9.7), { x: next[0], y: next[1], r: 34 });
      M.mover(ctx, clock, { start: 10.2, end: 12,
        path: [next, [740, next[1]], [740, 410], [800, 410]],
        label: H.fmt(m.shifted.p) + ' / ' + H.fmt(m.shifted.q) });
      M.arrival(ctx, F.seg(clock, 12, 12.3), [810, 392, 390, 96]);
    } else if (movement) {
      const old = m.atPrice(K.num(o.fromPrice, 6));
      const now = m.atPrice(F.lerp(old.p, K.num(o.toPrice, 8), K.unit(o.u)));
      const a = g.point(old.qd, old.p), b = g.point(now.qd, now.p);
      H.dot(ctx, a, C.blueLt, o); H.dot(ctx, b, C.coral, o, true); H.arrow(ctx, [a, b], o, C.coral);
      H.callout(ctx, b, 820, 220, 'Along demand', 'Own price changes', o, C.coral);
      H.annotationLines(ctx, ['Same demand curve', 'P = ' + H.fmt(now.p, 1), 'Qd = ' + H.fmt(now.qd, 1), 'Supply shown for context'], 820, 380, o);
    } else if (['imbalance', 'shortage', 'surplus'].includes(mode)) {
      const prices = mode === 'imbalance' ? [K.num(o.lowPrice, 4), K.num(o.highPrice, 8)] : [K.num(o.price, mode === 'shortage' ? 4 : 8)];
      // Match callout vertical order to the price lines, avoiding crossed leaders.
      prices.slice().sort((a, b) => b - a).forEach((price, i) => { return window.EXPLAIN.parts.part(ctx,String('price-'+price),'group',()=>{
        const z = m.atPrice(price), a = g.point(z.qs, price), b = g.point(z.qd, price), col = z.surplus > 0 ? C.coral : C.amber;
        H.line(ctx, [[140, a[1]], [680, a[1]]], F.rgba(col, 0.5), window.EXPLAIN.parts.progress(H.part(o, 1, 3)), 2, [7, 7]);
        H.line(ctx, [a, b], col, window.EXPLAIN.parts.progress(H.part(o, 1, 3)), 7); H.dot(ctx, a, col, o); H.dot(ctx, b, col, o);
        const label = z.shortage > 0 ? 'Shortage' : z.surplus > 0 ? 'Surplus' : 'Equilibrium';
        H.callout(ctx, [(a[0] + b[0]) / 2, a[1]], 820, 220 + i * 225,
          label + ': ' + H.fmt(Math.abs(z.qd - z.qs)), 'At price ' + H.fmt(price), o, col);
        H.annotation(ctx, 'Qd ' + H.fmt(z.qd) + '; Qs ' + H.fmt(z.qs), 820, 342 + i * 225, o);
      }); });
    } else {
      window.EXPLAIN.parts.fragment(ctx,String('equilibrium'),'mark',null,()=> (H.callout(ctx, base, 820, 240, 'Equilibrium', 'Qd = Qs', o)));
      H.annotationLines(ctx, ['P = ' + H.fmt(m.base.p), 'Q = ' + H.fmt(m.base.q)], 820, 410, o);
    }
    if (H.on(o, 'demand')) H.dot(ctx, g.point(m.base.q * 0.65, m.a + (shifted ? m.da : 0) - m.b * m.base.q * 0.65), C.coral, o, true);
    if (H.on(o, 'supply')) H.dot(ctx, g.point(m.base.q * 0.65, m.c + m.d * m.base.q * 0.65), C.coral, o, true);
    H.end(ctx, o, 'Simplified linear market; other determinants held fixed.');
  }
  K.register('supplyDemand', { draw, calculate });
})();
