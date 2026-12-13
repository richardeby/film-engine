/* EXPLAIN.inflation.draw(ctx,V,{p,t,labels,highlight,mode:'basket'|'values',u,
   basket:[{name,quantity,basePrice,price}], rate:.03, years:10,
   nominal:1000, nominalGrowth:.05}). Up to 4 fixed-quantity basket items.
   u interpolates prices in basket mode; values mode displays year years*u.
   highlight: basket | purchasingPower | nominal | real.
   calculate(o) returns cost totals, CPI-like index, period inflation, nominal
   and base-year real value, and purchasing power of a fixed base-year $100.
   Basket and annual-rate views are INDEPENDENT illustrative examples. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  const DEFAULT = [
    { name: 'Bread', quantity: 2, basePrice: 2, price: 2.2 },
    { name: 'Milk', quantity: 1, basePrice: 4, price: 4.4 },
    { name: 'Bus rides', quantity: 2, basePrice: 1, price: 1.1 }
  ];
  function calculate(o = {}) {
    const basket = o.basket === undefined ? DEFAULT : o.basket, u = K.unit(o.u);
    if (!Array.isArray(basket) || basket.length < 1 || basket.length > 4 || !basket.every((b) => b &&
      typeof b.name === 'string' && [b.quantity, b.basePrice, b.price].every((v) => Number.isFinite(v) && v > 0)))
      return { valid: false, reason: 'Use 1–4 named items with positive quantities and prices.' };
    const rate = K.num(o.rate, 0.03), years = K.num(o.years, 10), nominal = K.num(o.nominal, 1000), growth = K.num(o.nominalGrowth, 0.05);
    if (!(rate > -1 && growth > -1 && years >= 0 && years <= 100 && nominal > 0)) return { valid: false, reason: 'Use rates above −100%, 0–100 years and positive money.' };
    const items = basket.map((b) => Object.assign({}, b, { current: F.lerp(b.basePrice, b.price, u) }));
    const base = items.reduce((s, b) => s + b.quantity * b.basePrice, 0), cost = items.reduce((s, b) => s + b.quantity * b.current, 0);
    const year = years * u, priceFactor = Math.pow(1 + rate, year), nominalValue = nominal * Math.pow(1 + growth, year);
    const m = { valid: true, items, base, cost, index: 100 * cost / base, inflation: cost / base - 1,
      rate, growth, years, year, nominal, priceFactor, nominalValue, realValue: nominalValue / priceFactor, purchasingPower: 100 / priceFactor };
    if (![m.index, m.priceFactor, m.nominalValue, m.realValue, m.purchasingPower].every(Number.isFinite)) return { valid: false, reason: 'Values exceed the supported numeric range.' };
    return m;
  }
  function draw(ctx, V, o = {}) {
    const clock = K.unit(o.p) * 16, M = window.EXPLAIN.motion;
    o = Object.assign({}, o, { p: 1, t: 16 });
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Inflation', m.reason);
    const values = o.mode === 'values';
    if (!H.begin(ctx, V, o, values ? 'Inflation and purchasing power' : 'A simplified CPI basket',
      values ? 'Separate example: constant annual inflation of ' + H.pct(m.rate, 0) : 'Same quantities; compare the cost across two periods')) return;
    if (!values) {
      const gap = 20, w = (1168 - gap * (m.items.length - 1)) / m.items.length;
      // Three basket inputs in the authored page; custom baskets keep the
      // same bounded collection interval before the index calculation.
      const span = 10 / m.items.length;
      const cost = m.base + m.items.reduce((sum, b, i) => sum + b.quantity * (b.current - b.basePrice) * F.smooth(F.seg(clock, 1.2 + i * span + span * .75, 1.2 + i * span + span * .92)), 0);
      m.items.forEach((b, i) => window.EXPLAIN.parts.part(ctx,String('basket-'+b.name),'group',()=> (H.item(ctx, o, i, m.items.length, () => {
        const x = 56 + i * (w + gap);
        H.box(ctx, x, 192, w, 244, i % 2 ? C.blue : C.teal, H.on(o, 'basket'), K.num(o.t, 0) + i);
        // Stylized basket: its three vertical slats are decorative, not units.
        H.line(ctx, [[x + w / 2 - 35, 229], [x + w / 2 - 25, 274], [x + w / 2 + 25, 274], [x + w / 2 + 35, 229]], C.tealLt, window.EXPLAIN.parts.progress(H.part(o, i, m.items.length)), 4);
        for (let j = -1; j <= 1; j++) H.line(ctx, [[x + w / 2 + j * 15, 235], [x + w / 2 + j * 12, 267]], C.blueLt, window.EXPLAIN.parts.progress(H.part(o, i, m.items.length)), 2);
        H.text(ctx, b.name + ' × ' + H.fmt(b.quantity), x + w / 2, 327, o, { align: 'center' });
        const price = F.lerp(b.basePrice, b.current, F.smooth(F.seg(clock, 1.2 + i * span + span * .24, 1.2 + i * span + span * .43)));
        H.text(ctx, '$' + H.fmt(b.basePrice, 2) + ' → $' + H.fmt(price, 2), x + w / 2, 385, o, { align: 'center' });
      }))));
      H.annotationLines(ctx, ['Base cost: $' + H.fmt(m.base, 2), 'Now: $' + H.fmt(cost, 2)], 56, 518, o);
      H.callout(ctx, [640, 436], 760, 510, 'Index = ' + H.fmt(F.lerp(100, m.index, F.smooth(F.seg(clock, 12.2, 12.9))), 1), 'Base period = 100', o);
      H.annotation(ctx, 'Period inflation: ' + H.pct(m.inflation * F.smooth(F.seg(clock, 14.1, 14.8)), 1), 760, 630, o, { color: C.amber });
      m.items.forEach((b, i) => {
        const x = 56 + i * (w + gap) + w / 2, start = 1.2 + i * span;
        M.mover(ctx, clock, { start, end: start + span * .24, path: [[x, 274], [x, 350]] });
        M.arrival(ctx, F.seg(clock, start + span * .24, start + span * .24 + .3), [x - w / 2 + 12, 350, w - 24, 52]);
        M.mover(ctx, clock, { start: start + span * .46, end: start + span * .75,
          path: [[x, 412], [x, 462], [440, 462], [440, 551]], label: '$' + H.fmt(b.current, 2) });
        M.arrival(ctx, F.seg(clock, start + span * .75, start + span * .75 + .3), [50, 530, 450, 52]);
      });
      M.mover(ctx, clock, { start: 11.2, end: 12.2, path: [[440, 551], [640, 551], [640, 490], [730, 490]], label: '$' + H.fmt(m.cost, 2) });
      M.arrival(ctx, F.seg(clock, 12.2, 12.5), [750, 470, 400, 54]);
      M.mover(ctx, clock, { start: 13.1, end: 14.1, path: [[1140, 495], [1190, 495], [1190, 605]], label: H.fmt(m.index, 1) });
      M.arrival(ctx, F.seg(clock, 14.1, 14.4), [750, 590, 470, 56]);
    } else {
      const max = Math.max(m.nominal, m.nominalValue, m.realValue) * 1.1;
      if(o.labels !== false) window.EXPLAIN.parts.part(ctx,String("purchasingPower"),'region',()=> (H.item(ctx, o, 0, 2, () => {
        H.box(ctx, 56, 190, 520, 400, C.teal, H.on(o, 'purchasingPower'), K.num(o.t, 0));
        H.text(ctx, 'A fixed $100 buys', 86, 255, o);
        H.text(ctx, '$' + H.fmt(m.purchasingPower, 2), 86, 340, o, { size: 64, color: C.amber });
        H.lines(ctx, ['of base-year goods', 'after ' + H.fmt(m.year, 1) + ' years.'], 86, 410, o);
        H.text(ctx, 'Price index: ' + H.fmt(m.priceFactor * 100, 2), 86, 546, o);
      })));
      window.EXPLAIN.parts.part(ctx,String("growth-comparison"),'region',()=> (H.item(ctx, o, 1, 2, () => {
        H.annotation(ctx, 'Starting amount: $' + H.fmt(m.nominal), 650, 220, o);
        H.annotation(ctx, 'Growth: ' + H.pct(m.growth, 0) + ' per year', 650, 268, o, { color: C.textDim });
        const rows = [['Nominal', m.nominalValue, C.blueLt, 'nominal'], ['Real', m.realValue, C.tealLt, 'real']];
        rows.forEach(([label, value, col, key], i) => { return window.EXPLAIN.parts.part(ctx,String(key),'group',()=>{
          const y = 330 + i * 155;
          H.text(ctx, label + ': $' + H.fmt(value, 2), 650, y, o);
          H.box(ctx, 650, y + 20, 550 * value / max, 40, col, H.on(o, key), K.num(o.t, 0));
        }); });
        H.callout(ctx, [900, 525], 760, 600, 'Base-year dollars', null, o, C.tealLt);
      })));
    }
    H.end(ctx, o, values ? 'Real = nominal ÷ price index × 100. Constant rates assumed.' : 'Fixed basket illustration; official CPI methods are more detailed.');
  }
  K.register('inflation', { draw, calculate, DEFAULT });
})();
