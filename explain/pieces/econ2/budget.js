/* [econ2] EXPLAIN.budget.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     income:3000, fractions:[.5,.3,.2], names:['Needs','Wants','Savings / debt']})
   V maps a 1280x720 local canvas. highlight: category index 0..2 or 'income'.
   model(o) returns amounts, fractions and exampleRule; fractions must sum to 1.
   Three editable categories; net monthly income, not gross pay. No advice.
   The standard 20% bucket includes savings AND extra debt repayment. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.econ2, K=EX.kit;
  function model(o = {}) {
    const income = o.income === undefined ? 3000 : o.income;
    const fractions = o.fractions === undefined ? [.5, .3, .2] : o.fractions;
    const names = o.names === undefined ? ['Needs', 'Wants', 'Savings / debt'] : o.names;
    if (!H.valid(income, 0, 1000000)) return H.bad('Income must be between $0 and $1,000,000.');
    if (!Array.isArray(fractions) || fractions.length !== 3 || !fractions.every((v) => H.valid(v, 0, 1)) || Math.abs(fractions.reduce((a, b) => a + b, 0) - 1) > 1e-9) return H.bad('Use three fractions adding to 1.');
    if (!Array.isArray(names) || names.length !== 3 || !names.every(H.short)) return H.bad('Use three short category names.');
    return { ok: true, income, fractions: fractions.slice(), names: names.slice(), amounts: fractions.map((v) => income * v),
      exampleRule: fractions.every((v, i) => Math.abs(v - [.5, .3, .2][i]) < 1e-9) && names.join('|') === 'Needs|Wants|Savings / debt' };
  }
  function draw(ctx, V, o = {}) {
    const S = K.state(o,{labels:'boolean'}), M = model(o), colors = [C.teal, C.blue, C.amber];
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      H.heading(ctx, 'A monthly budget', M.exampleRule ? '50 / 30 / 20 is one example rule, not a requirement.' : 'An illustrative allocation of monthly take-home income.', S);
      K.scope(ctx,{id:String('income'),kind:'region'},()=> (H.part(ctx, S, 0, 5, () => {
        H.panel(ctx, 350, 155, 580, 76, C.teal, window.EXPLAIN.parts.hot(null,S.highlight === 'income') ? S.emphasis : 0);
        H.text(ctx, 'Take-home income  ' + K.format(M.income,H.moneyFixed), 640, 207, S, { align: 'center', size: 38 });
      })));
      let left = 80;
      M.fractions.forEach((v, i) => { return K.scope(ctx,{id:String(['needs','wants','savings-debt'][i]),kind:'group'},()=>{
        const x = left, w = 1120 * v; left += w;
        H.part(ctx, S, i + 1, 5, () => {
          H.rect(ctx, x, 274, w, 50, colors[i], 0);
          if (w > 140) H.text(ctx, K.format(v,{...H.percent,digits:0}), x + w / 2, 312, S, { align: 'center', color: C.ink });
          const bx = 60 + i * 400;
          H.panel(ctx, bx, 402, 360, 160, colors[i], window.EXPLAIN.parts.hot(null,S.highlight === i) ? S.emphasis : 0);
          H.text(ctx, K.format(M.amounts[i],{...H.moneyFixed,digits:M.amounts[i] % 1 ? 2 : 0,minDigits:M.amounts[i] % 1 ? 2 : 0}), bx + 180, 494, S, { size: 46, align: 'center', color: colors[i] });
          H.text(ctx,K.format(v,H.percent) + ' of income',bx + 180,539,S,H.center);
          H.nameCall(ctx, S, { x: x + w / 2, y: 324, lx: bx + 20, ly: 382, text: M.names[i], color: colors[i] });
          H.flow(ctx, [bx + 80, 580], [bx + 280, 580], S, colors[i], i / 3);
        });
      }); });
      H.note(ctx, M.exampleRule ? '20% bucket: saving and extra debt payments.' : 'Categories and shares are editable; the bar totals 100%.', 637, S);
      H.note(ctx, 'Amounts show allocation, not a forecast or recommendation.', 685, S);
    });
  }
  K.register('budget',{ model, draw });
})();
