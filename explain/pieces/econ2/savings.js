/* [econ2] EXPLAIN.savings.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     annual:3000, rate:.05, startAge:25, endAge:65,
     earlyStart:25, earlyStop:65, lateStart:35, lateStop:65})
   model(o) returns two annual schedules and their contributed/growth totals.
   Each contribution arrives at the END of a saving year [age,age+1]. Stop
   is exclusive: [25,35] means 10 deposits, at ages 26..35. No initial lump sum.
   highlight:'early'|'late'. t only animates emphasis, never changes the rate.
   Constant nominal rate; no inflation, fees, tax, losses or prediction. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, C = window.FLAT.C, H = EX.econ2;
  function model(o = {}) {
    const read = (k, v) => o[k] === undefined ? v : o[k];
    const M = { ok: true, annual: read('annual', 3000), rate: read('rate', .05), startAge: read('startAge', 25), endAge: read('endAge', 65),
      earlyStart: read('earlyStart', 25), earlyStop: read('earlyStop', 65), lateStart: read('lateStart', 35), lateStop: read('lateStop', 65) };
    if (!H.valid(M.annual, 0, 100000) || !H.valid(M.rate, 0, .2)) return H.bad('Use annual saving $0..$100,000 and rate 0..20%.');
    if (![M.startAge, M.endAge, M.earlyStart, M.earlyStop, M.lateStart, M.lateStop].every((v) => H.valid(v, 0, 100) && Number.isInteger(v)) || M.endAge <= M.startAge) return H.bad('Use whole ages 0..100 and a positive time span.');
    function series(start, stop) {
      let balance = 0, contributed = 0;
      const points = [[M.startAge, 0]];
      for (let age = M.startAge; age < M.endAge; age++) {
        const add = age >= start && age < stop ? M.annual : 0;
        balance = balance * (1 + M.rate) + add; contributed += add;
        points.push([age + 1, balance]);
      }
      return { start, stop, years: stop - start, points, balance, contributed, growth: balance - contributed };
    }
    if (M.earlyStart < M.startAge || M.lateStart < M.startAge || M.earlyStop > M.endAge || M.lateStop > M.endAge || M.earlyStop < M.earlyStart || M.lateStop < M.lateStart) return H.bad('Saving intervals must fit inside the chart ages.');
    if (M.earlyStart > M.lateStart) return H.bad('Earlier start must not be after later start.');
    M.early = series(M.earlyStart, M.earlyStop); M.late = series(M.lateStart, M.lateStop); return M;
  }
  function draw(ctx, V, o = {}) {
    const S = H.state(o), M = model(o);
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      H.heading(ctx, 'Saving over decades', H.money(M.annual) + ' at each saving year-end; same illustrative ' + H.pct(M.rate) + ' annual rate.', S);
      const colors = [C.tealLt, C.blueLt], data = [M.early, M.late];
      const ymax = Math.max(1000, Math.ceil(Math.max(M.early.balance, M.late.balance) / 50000) * 50000);
      const span = M.endAge - M.startAge;
      H.chart(ctx, { box: [170, 245, 590, 290], xMax: span, yMax: ymax,
        xTicks: [0, Math.floor(span / 2), span].filter((v, i, a) => a.indexOf(v) === i), xFormat: (v) => v + M.startAge,
        yTicks: [0, ymax / 2, ymax], yFormat: (v) => '$' + H.num(v / 1000, 1) + 'k',
        series: data.map((d, i) => ({ id: ['early','late'][i], points: d.points.map((v) => [v[0] - M.startAge, v[1]]), color: colors[i], dim: S.highlight && S.highlight !== ['early', 'late'][i] })) }, S);
      H.text(ctx, 'Balance', 170, 214, S); H.text(ctx, 'Age', 420, 626, S, { align: 'center' });
      data.forEach((d, i) => window.EXPLAIN.parts.fragment(ctx,String(['early','late'][i]),'group',null,()=> (H.part(ctx, S, i + 1, 3, () => {
        const y = 188 + i * 213;
        H.panel(ctx, 828, y, 392, 190, colors[i], window.EXPLAIN.parts.hot(null,S.highlight === ['early', 'late'][i]) ? S.emphasis : 0);
        H.text(ctx, (i ? 'Later' : 'Earlier') + ': ' + d.start + '\u2013' + d.stop, 848, y + 44, S, { color: colors[i] });
        H.text(ctx, H.money(d.balance), 848, y + 98, S, { size: 44 });
        H.text(ctx, 'Paid in ' + H.money(d.contributed), 848, y + 146, S);
        H.text(ctx, d.years + ' yearly deposits', 848, y + 182, S, { color: C.textDim });
      }))));
      H.call(ctx, S, { x: 760, y: 245 + 290 * (1 - M.early.balance / ymax), lx: 320, ly: 184,
        text: M.early.contributed === M.late.contributed ? 'Equal contributions' : 'Different contributions', color: C.amber });
      H.note(ctx, 'Constant-rate model; no inflation, tax or fees. Not a forecast.', 685, S);
    });
  }
  EX.savings = { draw, model }; window.EXPLAIN.parts.attach(EX.savings,'savings'); EX.pieces.savings = EX.savings;
})();
