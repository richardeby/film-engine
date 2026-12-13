/* EXPLAIN.econCompoundInterest.draw(ctx,V,{p,t,labels,highlight,u,principal:1000,
   rate:.05,years:10,periods:1}). periods = compounding periods per year.
   highlight: compound | simple | principal. u advances in completed periods;
   curve vertices are credited balances, straight joins are visual guides.
   calculate(o) returns nominal balances. No deposits, fees, taxes or inflation. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const principal = K.num(o.principal, 1000), rate = K.num(o.rate, 0.05), years = K.num(o.years, 10), periods = K.num(o.periods, 1);
    if (!(principal > 0 && rate >= 0 && rate <= 1 && Number.isInteger(years) && years >= 1 && years <= 100 &&
      Number.isInteger(periods) && periods >= 1 && periods <= 365)) return { valid: false, reason: 'Use positive principal, 0–100% rate, and whole periods.' };
    const steps = Math.floor(years * periods * K.unit(o.u) + 1e-9), year = steps / periods;
    const balance = (k) => principal * Math.pow(1 + rate / periods, k);
    const compound = balance(steps), simple = principal * (1 + rate * year), final = balance(years * periods);
    if (!Number.isFinite(final)) return { valid: false, reason: 'The final balance exceeds the numeric range.' };
    // At most 501 vertices, retaining exact endpoints and credited balances.
    const count = Math.min(500, steps), data = [];
    for (let i = 0; i <= count; i++) { const k = count ? Math.floor(steps * i / count) : 0; data.push([k / periods, balance(k)]); }
    return { valid: true, principal, rate, years, periods, steps, year, compound, simple, interest: compound - principal, final, data };
  }
  function draw(ctx, V, o = {}) {
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Compound interest', m.reason);
    if (!H.begin(ctx, V, o, 'Compound interest', H.pct(m.rate, 0) + ' nominal annual rate; ' + m.periods + ' compounding period(s) per year')) return;
    const ymax = Math.ceil(m.final * 1.08 / (m.principal / 2)) * (m.principal / 2);
    const g = H.axes(ctx, { x: 160, y: 220, w: 550, h: 330, xmin: 0, xmax: m.years, ymin: 0, ymax,
      xticks: [0, m.years / 2, m.years], yticks: [0, m.principal, ymax] }, o);
    window.EXPLAIN.parts.fragment(ctx,String('axes'),'axis',null,()=> (H.text(ctx, 'Dollars', 56, 184, o))); window.EXPLAIN.parts.fragment(ctx,String('axes'),'axis',null,()=> (H.text(ctx, 'Years', 430, 630, o, { align: 'center' })));
    window.EXPLAIN.parts.fragment(ctx,String('principal'),'region',null,()=> (H.series(ctx, g, [[0, m.principal], [m.years, m.principal]], F.rgba(C.textDim, 0.5), o, [6, 8])));
    window.EXPLAIN.parts.fragment(ctx,String('simple'),'region',null,()=> (H.series(ctx, g, [[0, m.principal], [m.year, m.simple]], C.blueLt, o, [10, 7])));
    if (m.data.length > 1) window.EXPLAIN.parts.fragment(ctx,String('compound'),'region',null,()=> (H.series(ctx, g, m.data, C.tealLt, o)));
    window.EXPLAIN.parts.fragment(ctx,String('compound'),'region',null,()=> (H.dot(ctx, g.point(m.year, m.compound), C.amber, o, H.on(o, 'compound'))));
    window.EXPLAIN.parts.fragment(ctx,String('simple'),'region',null,()=> (H.dot(ctx, g.point(m.year, m.simple), C.blueLt, o, H.on(o, 'simple'))));
    if (H.on(o, 'principal')) window.EXPLAIN.parts.fragment(ctx,String('principal'),'region',null,()=> (H.dot(ctx, g.point(0, m.principal), C.coral, o, true)));
    window.EXPLAIN.parts.fragment(ctx,String('compound'),'region',null,()=> (H.nameCall(ctx, g.point(m.year, m.compound), 820, 215, 'Compound', '$' + H.fmt(m.compound, 2), o)));
    if(o.labels === false) {
      window.EXPLAIN.parts.fragment(ctx,'simple','region',null,()=>H.text(ctx,'Simple',820,390,o,{color:C.blueLt}));
      window.EXPLAIN.parts.fragment(ctx,'principal','region',null,()=>H.text(ctx,'Principal',820,436,o,{color:C.textDim}));
    }
    H.annotationLines(ctx, ['Simple: $' + H.fmt(m.simple, 2), 'Principal: $' + H.fmt(m.principal), 'Year: ' + H.fmt(m.year, 1)], 820, 390, o);
    H.annotation(ctx, 'Interest earns interest.', 820, 578, o, { color: C.tealLt });
    H.end(ctx, o, 'Fixed rate; no contributions, withdrawals, taxes, fees or inflation.');
  }
  K.register('econCompoundInterest', { draw, calculate });
})();
