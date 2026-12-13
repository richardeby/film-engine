/* EXPLAIN.monetaryPolicy.draw(ctx,V,{p,t,labels,highlight,shock:1,u:1}).
   shock 1 = tightening, -1 = easing. u advances the illustrative transmission
   sequence; it is not elapsed calendar time. highlight: rate | borrowing |
   spending | inflation. No rate forecasts or calibrated lag estimates. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const shock = K.num(o.shock, 1) < 0 ? -1 : 1;
    const starts = [0, 0.18, 0.46, 0.78], u = K.unit(o.u);
    return { shock, direction: [shock, shock, -shock, -shock],
      progress: starts.map((s) => F.seg(u, s, Math.min(1, s + 0.18))) };
  }
  function draw(ctx, V, o = {}) {
    const m = calculate(o);
    if (!H.begin(ctx, V, o, 'Central banks and interest rates', 'Expected effects, other things equal; outcomes vary')) return;
    const nodes = [['Policy', 'rate', 'rate'], ['Borrowing', 'costs', 'borrowing'], ['Total', 'spending', 'spending'], ['Inflation', 'pressure', 'inflation']];
    nodes.forEach((n, i) => window.EXPLAIN.parts.part(ctx,String(n[2]),'node',()=> (H.item(ctx, o, i, 4, () => {
      const x = 56 + i * 306, active = H.on(o, n[2]);
      H.box(ctx, x, 225, 250, 225, i % 2 ? C.blue : C.teal, active, K.num(o.t, 0) + i);
      H.lines(ctx, n.slice(0, 2), x + 125, 286, o, { align: 'center' });
      const d = m.direction[i], progress = m.progress[i];
      const from = [x + 125, d > 0 ? 422 : 365], to = [x + 125, d > 0 ? 365 : 422];
      window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [from, to], progress * F.ease.out(window.EXPLAIN.parts.progress(H.part(o, i, 4))), { color: C.amber, width: 7, head: 15 })));
      if (i < 3) H.arrow(ctx, [[x + 262, 335], [x + 294, 335]], Object.assign({}, o, { p: Math.min(K.unit(o.p), m.progress[i + 1]) }), C.amber, true);
    }))));
    H.annotation(ctx, 'Lags: months to years; timing varies', 56, 520, o, { color: C.amber });
    H.callout(ctx, [1100, 450], 760, 580, 'Inflation pressure', 'A change in price growth', o, C.coral);
    H.annotationLines(ctx, ['Transmission also depends on', 'banks, expectations and shocks.'], 56, 590, o);
    H.end(ctx, o, 'Simplified borrowing-cost channel; not a mechanical forecast.');
  }
  K.register('monetaryPolicy', { draw, calculate });
})();
