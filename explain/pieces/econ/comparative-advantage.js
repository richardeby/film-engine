/* EXPLAIN.comparativeAdvantage.draw(ctx,V,{p,t,labels,highlight,mode:'costs'|
   'trade',u,productivity:[[4,2],[1,3]],labour:[10,10],baselineShares:[.5,.5],
   trade:{good0:12,good1:12},countries:['A','B'],goods:['Wheat','Cloth']}).
   productivity = goods per worker-day; shares = baseline fraction making good0.
   The lower-OC country specializes in good0; the other in good1. u stages the
   balanced exchange after specialization. highlight: A | B | trade.
   calculate(o) returns OCs, production, before/after bundles and gains. Equal
   OCs are rejected here (no strict comparative advantage in this model).
   Linear technologies, divisible goods, full employment, no trade costs. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const prod = o.productivity === undefined ? [[4, 2], [1, 3]] : o.productivity;
    const labour = o.labour === undefined ? [10, 10] : o.labour;
    const shares = o.baselineShares === undefined ? [0.5, 0.5] : o.baselineShares;
    const tr = Object.assign({ good0: 12, good1: 12 }, o.trade || {});
    if (!Array.isArray(prod) || prod.length !== 2 || !prod.every((r) => Array.isArray(r) && r.length === 2 && r.every((v) => Number.isFinite(v) && v > 0)) ||
      !Array.isArray(labour) || labour.length !== 2 || !labour.every((v) => Number.isFinite(v) && v > 0) ||
      !Array.isArray(shares) || shares.length !== 2 || !shares.every((v) => Number.isFinite(v) && v >= 0 && v <= 1) ||
      ![tr.good0, tr.good1].every((v) => Number.isFinite(v) && v > 0)) return { valid: false, reason: 'Use two positive technologies and a feasible trade.' };
    const oc = prod.map((r) => r[1] / r[0]);
    if (Math.abs(oc[0] - oc[1]) < 1e-9) return { valid: false, reason: 'Equal opportunity costs: no strict comparative advantage.' };
    const exporter0 = oc[0] < oc[1] ? 0 : 1, exporter1 = 1 - exporter0;
    const before = prod.map((r, i) => [r[0] * labour[i] * shares[i], r[1] * labour[i] * (1 - shares[i])]);
    const production = prod.map((r, i) => i === exporter0 ? [r[0] * labour[i], 0] : [0, r[1] * labour[i]]);
    if (tr.good0 > production[exporter0][0] || tr.good1 > production[exporter1][1]) return { valid: false, reason: 'Trade cannot exceed the specialized output.' };
    const u = K.unit(o.u), after = production.map((r) => r.slice());
    after[exporter0][0] -= tr.good0 * u; after[exporter1][0] += tr.good0 * u;
    after[exporter1][1] -= tr.good1 * u; after[exporter0][1] += tr.good1 * u;
    const gains = after.map((r, i) => r.map((v, j) => v - before[i][j]));
    const bothGain = gains.every((r) => r.every((v) => v >= -1e-9) && r.some((v) => v > 1e-9));
    const terms = tr.good1 / tr.good0, betweenCosts = terms > oc[exporter0] && terms < oc[exporter1];
    if (![...before.flat(), ...production.flat(), ...after.flat(), ...oc, terms].every(Number.isFinite)) return { valid: false, reason: 'The example exceeds the supported numeric range.' };
    return { valid: true, prod, labour, shares, oc, exporter0, exporter1, before, production, after, gains, bothGain, terms, betweenCosts, tr, u };
  }
  function draw(ctx, V, o = {}) {
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Comparative advantage', m.reason);
    const countries = Array.isArray(o.countries) && o.countries.length === 2 ? o.countries.map(String) : ['A', 'B'];
    const goods = Array.isArray(o.goods) && o.goods.length === 2 ? o.goods.map(String) : ['Wheat', 'Cloth'];
    const trade = o.mode === 'trade';
    if (!H.begin(ctx, V, o, 'Comparative advantage', trade ? 'Specialize, then exchange; compare consumption bundles' : 'Two countries, two goods; output per worker-day')) return;
    if (!trade) {
      H.text(ctx, goods[0], 355, 206, o, { color: C.tealLt }); H.text(ctx, goods[1], 620, 206, o, { color: C.blueLt });
      countries.forEach((name, i) => window.EXPLAIN.parts.part(ctx,String(i ? 'B' : 'A'),'group',()=> (H.item(ctx, o, i, 2, () => {
        H.box(ctx, 56, 235 + i * 140, 790, 112, i ? C.blue : C.teal, H.on(o, i ? 'B' : 'A'), K.num(o.t, 0));
        H.text(ctx, name, 90, 307 + i * 140, o, { size: 44 });
        H.text(ctx, H.fmt(m.prod[i][0]), 385, 307 + i * 140, o, { size: 48 });
        H.text(ctx, H.fmt(m.prod[i][1]), 650, 307 + i * 140, o, { size: 48 });
      }))));
      H.annotationLines(ctx, ['Cost of 1 ' + goods[0], countries[0] + ': ' + H.fmt(m.oc[0], 2) + ' ' + goods[1],
        countries[1] + ': ' + H.fmt(m.oc[1], 2) + ' ' + goods[1]], 890, 248, o);
      H.callout(ctx, [800, 290 + 140 * m.exporter0], 56, 552, countries[m.exporter0] + ': lower cost of ' + goods[0],
        countries[m.exporter1] + ': lower cost of ' + goods[1], o, C.amber);
      H.annotation(ctx, 'Cost = forgone output', 800, 615, o, { color: C.textDim });
    } else {
      const pair = (r) => H.fmt(r[0], 1) + ' / ' + H.fmt(r[1], 1);
      H.text(ctx, goods[0] + ' / ' + goods[1], 56, 190, o, { color: C.textDim });
      H.text(ctx, 'Before', 410, 190, o); H.text(ctx, 'After trade', 750, 190, o);
      countries.forEach((name, i) => window.EXPLAIN.parts.part(ctx,String(i ? 'B' : 'A'),'group',()=> (H.item(ctx, o, i, 2, () => {
        H.box(ctx, 56, 220 + i * 135, 1168, 110, i ? C.blue : C.teal, H.on(o, i ? 'B' : 'A'), K.num(o.t, 0));
        H.text(ctx, name, 88, 290 + i * 135, o, { size: 44 });
        H.text(ctx, pair(m.before[i]), 410, 290 + i * 135, o, { size: 42 });
        H.text(ctx, pair(m.after[i]), 750, 290 + i * 135, o, { size: 42, color: C.amber });
      }))));
      const wheat = [[1100, 270], [1100, 405]], cloth = [[1180, 405], [1180, 270]];
      if (m.exporter0 === 1) { wheat.reverse(); cloth.reverse(); }
      H.arrow(ctx, wheat, Object.assign({}, o, { p: Math.min(K.unit(o.p), m.u) }), C.tealLt, true);
      H.arrow(ctx, cloth, Object.assign({}, o, { p: Math.min(K.unit(o.p), m.u) }), C.blueLt, true);
      H.annotation(ctx, 'Exchange: ' + H.fmt(m.tr.good0 * m.u, 1) + ' ' + goods[0] + ' for ' + H.fmt(m.tr.good1 * m.u, 1) + ' ' + goods[1], 56, 527, o);
      H.callout(ctx, [1040, 420], 680, 577, m.bothGain ? 'Both bundles improve' : 'Compare the bundles',
        m.bothGain ? 'More of at least one good' : 'Gains depend on the trade', o, H.on(o, 'trade') ? C.coral : C.amber);
      H.annotation(ctx, 'Full specialization assumed', 56, 617, o, { color: C.textDim });
    }
    H.end(ctx, o, 'Simplified: constant productivity, full employment, no trade costs.');
  }
  K.register('comparativeAdvantage', { draw, calculate });
})();
