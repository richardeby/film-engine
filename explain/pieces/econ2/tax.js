/* [econ2] EXPLAIN.tax.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     mode:'brackets'|'increment', income:55000, extra:1000,
     brackets:[{upTo:10000,rate:.1},{upTo:40000,rate:.2},
               {upTo:Infinity,rate:.3}]})
   model(o): tax per slice, total, effective rate, marginal rate on NEXT dollar,
   newTotal and deltaTax for extra taxable income. Taxable income, not gross.
   1..4 increasing upper bounds; final bound Infinity (or null for JSON).
   highlight: bracket index|'marginal'|'effective'. These are fictional brackets;
   no deductions, credits, benefits phase-outs, payroll taxes or jurisdiction. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.econ2, K=EX.kit;
  function model(o = {}) {
    const income = o.income === undefined ? 55000 : o.income, extra = o.extra === undefined ? 1000 : o.extra;
    const input = o.brackets === undefined ? [{ upTo: 10000, rate: .1 }, { upTo: 40000, rate: .2 }, { upTo: Infinity, rate: .3 }] : o.brackets;
    if (!H.valid(income, 0, 10000000) || !H.valid(extra, 0, 10000000)) return H.bad('Use nonnegative income and extra income.');
    if (!Array.isArray(input) || input.length < 1 || input.length > 4) return H.bad('Use one to four ordered brackets.');
    let lower = 0, previousRate = 0;
    const brackets = [];
    for (let i = 0; i < input.length; i++) {
      const b = input[i]; if (!b) return H.bad('Every bracket needs an upper bound and rate.');
      const upper = b.upTo === null ? Infinity : b.upTo;
      if (!(upper > lower) || !(Number.isFinite(upper) || upper === Infinity) || !H.valid(b.rate, 0, 1) || (upper === Infinity && i !== input.length - 1)) return H.bad('Bounds must rise; rates must be between 0 and 1.');
      if (b.rate < previousRate) return H.bad('Progressive bracket rates must not decrease.');
      brackets.push({ lower, upper, rate: b.rate }); lower = upper; previousRate = b.rate;
    }
    if (lower !== Infinity) return H.bad('The last upper bound must be Infinity (or null).');
    const taxAt = (v) => brackets.reduce((sum, b) => sum + Math.max(0, Math.min(v, b.upper) - b.lower) * b.rate, 0);
    const slices = brackets.map((b) => Object.assign({}, b, { amount: Math.max(0, Math.min(income, b.upper) - b.lower), tax: Math.max(0, Math.min(income, b.upper) - b.lower) * b.rate }));
    const total = taxAt(income), newTotal = taxAt(income + extra), marginal = brackets.find((b) => income < b.upper).rate;
    return { ok: true, income, extra, slices, total, effective: income === 0 ? null : total / income, marginal, newTotal, deltaTax: newTotal - total, kept: extra - (newTotal - total) };
  }
  function draw(ctx, V, o = {}) {
    const time = K.unit(o.p)*16, S = K.state({...o,p:1,t:16},{labels:'boolean'}), M = model(o), colors = [C.teal, C.blue, C.coral, C.amber];
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      H.heading(ctx, 'Progressive tax: slices, not a single rate', 'Illustrative brackets; taxable income ' + K.format(M.income,H.moneyFixed) + '. No actual tax law.', S);
      if (o.mode !== 'increment') {
        const beat=12/M.slices.length;
        const values=M.slices.map((b,i)=>b.tax*F.smooth(F.seg(time,1.4+i*beat+beat*.3,1.4+i*beat+beat*.45)));
        const total=M.slices.reduce((sum,b,i)=>sum+b.tax*F.smooth(F.seg(time,1.4+i*beat+beat*.85,1.4+i*beat+beat)),0);
        let x = 60;
        M.slices.forEach((b, i) => window.EXPLAIN.parts.fragment(ctx,String('bracket-'+b.lower),'group',null,()=> (H.part(ctx, S, i, M.slices.length, () => {
          // At income zero there is no quantitative bar to draw.
          const w = M.income ? 1160 * b.amount / M.income : 0;
          H.rect(ctx, x, 161, w, 34, colors[i], 0); x += w;
        }))));
        H.text(ctx, 'Rate', 80, 248, S); H.text(ctx, 'Band ($)', 215, 248, S); H.text(ctx, 'Slice ($)', 420, 248, S); H.text(ctx, 'Tax ($)', 620, 248, S);
        M.slices.forEach((b, i) => window.EXPLAIN.parts.fragment(ctx,String('bracket-'+b.lower),'group',null,()=> (H.part(ctx, S, i, M.slices.length, () => {
          const y = 272 + i * 74;
          H.panel(ctx, 60, y, 710, 64, colors[i], window.EXPLAIN.parts.hot(null,S.highlight === i) ? S.emphasis : 0);
          H.text(ctx, K.format(b.rate,H.percent), 80, y + 46, S, { color: colors[i] });
          const compact = (v) => v >= 1000 && v % 1000 === 0 ? K.format(v / 1000,H.locale) + 'k' : K.format(v,{...H.locale,digits:2});
          H.text(ctx, b.upper === Infinity ? compact(b.lower) + '+' : compact(b.lower) + '\u2013' + compact(b.upper), 215, y + 46, S);
          H.text(ctx, K.format(b.amount,H.locale), 420, y + 46, S); H.text(ctx, K.format(values[i],H.locale), 620, y + 46, S);
        }))));
        H.panel(ctx, 815, 235, 405, 324, C.blue);
        H.text(ctx, 'Total tax', 840, 282, S); H.text(ctx, K.format(total,H.moneyFixed), 840, 338, S, { size: 48, color: C.amber });
        H.text(ctx, 'Effective: ' + (M.effective === null ? 'n/a' : K.format(total/M.income,{...H.percent,digits:2})), 840, 412, S, { color: window.EXPLAIN.parts.hot(null,S.highlight === 'effective') ? C.coral : C.text });
        H.text(ctx, 'Marginal: ' + K.format(M.marginal,H.percent), 840, 477, S, { color: window.EXPLAIN.parts.hot(null,S.highlight === 'marginal') ? C.coral : C.text });
        H.annotation(ctx,'(next dollar)',840,528,S,H.dim);
        H.call(ctx, S, { x: 815, y: 412, lx: 800, ly: 605, side: 'left', text: 'Effective rate = total tax / taxable income', color: C.amber });
        M.slices.forEach((b,i)=>{
          const at=1.4+i*beat,y=272+i*74;
          EX.motion.mover(ctx,time,{start:at,end:at+beat*.3,path:[[555,y],[705,y]]});
          EX.motion.arrival(ctx,F.seg(time,at+beat*.3,at+beat*.45),{x:610,y:y+10,w:145,h:50});
          EX.motion.mover(ctx,time,{start:at+beat*.45,end:at+beat*.72,path:[[750,y+38],[790,y+38],[790,215],[1135,215],[1135,265]]});
          EX.motion.mover(ctx,time,{start:at+beat*.72,end:at+beat*.85,path:[[1135,265],[1135,330]],label:K.format(b.tax,H.moneyFixed)});
          EX.motion.arrival(ctx,F.seg(time,at+beat*.85,at+beat),{x:830,y:294,w:370,h:65});
        });
        H.note(ctx, 'Only the slice in each bracket gets that bracket\u2019s rate.', 679, S);
      } else {
        H.annotation(ctx, 'Add ' + K.format(M.extra,H.moneyFixed) + ' of taxable income', 60, 200, S, { size: 42 });
        const frac = M.extra ? M.deltaTax / M.extra : 0;
        K.scope(ctx,{id:String("income-split"),kind:'region'},()=> (H.part(ctx, S, 0, 3, () => {
          if (M.extra > 0) {
            H.rect(ctx, 80, 270, 1120 * frac, 75, C.coral, 0);
            H.rect(ctx, 80 + 1120 * frac, 270, 1120 * (1 - frac), 75, C.teal, 0);
          }
        })));
        K.scope(ctx,{id:String("extra-tax"),kind:'region'},()=> (H.part(ctx, S, 1, 3, () => {
          H.nameCall(ctx, S, { x: 80 + 560 * frac, y: 345, lx: 80, ly: 421, text: 'Extra tax', color: C.coral });
          H.text(ctx, K.format(M.deltaTax,H.moneyFixed), 80, 497, S, { size: 54, color: C.coral });
        })));
        K.scope(ctx,{id:String("after-tax"),kind:'region'},()=> (H.part(ctx, S, 2, 3, () => {
          H.nameCall(ctx, S, { x: 80 + 1120 * frac + 560 * (1 - frac), y: 345, lx: 710, ly: 421, text: 'Extra income after tax', color: C.tealLt });
          H.text(ctx, K.format(M.kept,H.moneyFixed), 710, 497, S, { size: 54, color: C.tealLt });
        })));
        H.note(ctx, 'Tax rises from ' + K.format(M.total,H.moneyFixed) + ' to ' + K.format(M.newTotal,H.moneyFixed) + '.', 601, S);
        H.note(ctx, 'Crossing a threshold does not re-tax earlier slices.', 658, S);
      }
    });
  }
  K.register('tax',{ draw, model });
})();
