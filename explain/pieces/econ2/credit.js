/* [econ2] EXPLAIN.credit.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     mode:'growth'|'payoff', balance:1000, apr:.24, months:12,
     minimumRate:.03, minimumFloor:25, payment:100})
   highlight: 'minimum'|'fixed'|'interest'. APR is a fraction, not percent.
   compound(o): UNROUNDED monthly compounding without payments.
   payoff(o): cents-rounded interest, then payment at each month's end.
   minimum = max(floor, minimumRate * statement balance AFTER interest).
   Both schedules cap the final payment at the amount due. No new charges,
   fees, grace periods or changing APR. This is a monthly teaching model. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.econ2, K=EX.kit;
  function inputs(o = {}) {
    const M = { ok: true, balance: o.balance === undefined ? 1000 : o.balance, apr: o.apr === undefined ? .24 : o.apr,
      months: o.months === undefined ? 12 : o.months, minimumRate: o.minimumRate === undefined ? .03 : o.minimumRate,
      minimumFloor: o.minimumFloor === undefined ? 25 : o.minimumFloor, payment: o.payment === undefined ? 100 : o.payment };
    if (!H.valid(M.balance, 0, 1000000) || !H.valid(M.apr, 0, 1) || !H.valid(M.months, 0, 120) || !Number.isInteger(M.months)) return H.bad('Use nonnegative balance, APR 0..1, months 0..120.');
    if (!H.valid(M.minimumRate, 0, 1) || !H.valid(M.minimumFloor, .01, 1000000) || !H.valid(M.payment, .01, 1000000)) return H.bad('Use valid payment amounts and a rate from 0 to 1.');
    M.rate = M.apr / 12; return M;
  }
  function compound(o = {}) {
    const M = inputs(o); if (!M.ok) return M;
    M.end = M.balance * Math.pow(1 + M.rate, M.months);
    M.firstInterest = M.balance * M.rate;
    M.secondInterest = M.balance * (1 + M.rate) * M.rate;
    M.effectiveAnnual = Math.pow(1 + M.rate, 12) - 1;
    return M;
  }
  function schedule(M, kind) {
    let balance = H.cents(M.balance), interestTotal = 0, paidTotal = 0;
    const rows = [{ month: 0, balance: balance / 100, interest: 0, paid: 0 }];
    let status = balance === 0 ? 'paid' : 'limit';
    for (let month = 1; month <= 1200 && balance > 0; month++) {
      const interest = Math.round(balance * M.rate), due = balance + interest;
      const planned = kind === 'minimum' ? Math.max(H.cents(M.minimumFloor), Math.round(due * M.minimumRate)) : H.cents(M.payment);
      const paid = Math.min(due, planned);
      balance = due - paid; interestTotal += interest; paidTotal += paid;
      rows.push({ month, balance: balance / 100, interest: interest / 100, paid: paid / 100 });
      if (balance === 0) { status = 'paid'; break; }
      if (paid <= interest) { status = 'non-amortizing'; break; }
    }
    return { rows, months: rows.length - 1, interest: interestTotal / 100, totalPaid: paidTotal / 100, status };
  }
  function payoff(o = {}) { const M = inputs(o); return M.ok ? Object.assign(M, { minimum: schedule(M, 'minimum'), fixed: schedule(M, 'fixed') }) : M; }
  function draw(ctx, V, o = {}) {
    const time = K.unit(o.p)*16, S = K.state({...o,p:1,t:16},{labels:'boolean'}), comparison = o.mode === 'payoff', M = comparison ? payoff(o) : compound(o);
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      if (!comparison) {
        H.heading(ctx, 'Credit-card interest', 'Simplified monthly model: no payments, fees or new charges.', S);
        K.scope(ctx,{id:String("apr"),kind:'region'},()=> (H.part(ctx, S, 0, 4, () => {
          H.icon(ctx, 'card', 157, 214, C.teal, S.t);
          H.text(ctx, K.format(M.apr,H.percent) + ' APR / 12 = ' + K.format(M.rate,{...H.percent,digits:3}) + ' per month', 270, 221, S, { size: 42 });
        })));
        const amounts = [M.balance, M.balance + M.firstInterest*F.smooth(F.seg(time,6.5,7.5)), M.balance*(1+M.rate) + M.secondInterest*F.smooth(F.seg(time,12.5,13.5))], names = ['Start', 'After 1 month', 'After 2 months'];
        amounts.forEach((v, i) => K.scope(ctx,{id:String(['initial','after-month-1','after-month-2'][i]),kind:'group'},()=> (H.part(ctx, S, i + 1, 4, () => {
          const x = 60 + i * 410;
          H.panel(ctx, x, 326, 340, 158, i ? C.amber : C.teal, i === 2 && window.EXPLAIN.parts.hot(null,S.highlight === 'interest') ? S.emphasis : 0);
          H.text(ctx,names[i],x + 170,372,S,H.center);
          // not yet in EXPLAIN.kit: an uncomputed balance has an empty full-size result slot.
          const reveal=i ? F.smooth(F.seg(time,i===1?6.5:12.5,i===1?7:13)) : 1;
          ctx.save();if(reveal<1){ctx.beginPath();ctx.rect(x+15,400,310,55*reveal);ctx.clip();}
          H.text(ctx, K.format(v,{...H.moneyFixed,digits:2,minDigits:2}), x + 170, 441, S, { align: 'center', size: 44, color: i ? C.amber : C.tealLt });ctx.restore();
          if (i < 2) K.scope(ctx,{id:'flow',kind:'edge',mode:'leaf'},()=>F.arrow(ctx,[[x+349,408],[x+398,408]],1,{color:C.amber,width:3,head:9}));
        }))));
        for(let i=0;i<2;i++){
          const at=1.5+i*6,x=60+i*410,target=640+i*410;
          EX.motion.mover(ctx,time,{start:at,end:at+2.8,path:[[x+325,408],[x+398,408],[x+405,280],[1090,280],[1090,248]]});
          EX.motion.arrival(ctx,F.seg(time,at+2.8,at+3.2),{x:270,y:177,w:920,h:67});
          EX.motion.mover(ctx,time,{start:at+3.2,end:at+5,path:[[1090,275],[target,275],[target,300]],label:K.format(i?M.secondInterest:M.firstInterest,{...H.moneyFixed,digits:2,minDigits:2})});
          EX.motion.arrival(ctx,F.seg(time,at+5,at+6),{x:470+i*410,y:326,w:340,h:158});
        }
        H.call(ctx, S, { x: 810, y: 484, lx: 500, ly: 550, side: 'left', text: 'Month 1 interest: ' + K.format(M.firstInterest,{...H.moneyFixed,digits:2,minDigits:2}) });
        H.call(ctx, S, { x: 1220, y: 484, lx: 1210, ly: 550, side: 'left', text: 'Month 2 interest: ' + K.format(M.secondInterest,{...H.moneyFixed,digits:2,minDigits:2}) });
        H.note(ctx, 'Unpaid interest joins the balance; the next charge includes it.', 625, S);
        H.note(ctx, 'After ' + M.months + ' months: ' + K.format(M.end,{...H.moneyFixed,digits:2,minDigits:2}) + '; 1-year growth ' + K.format(M.effectiveAnnual,{...H.percent,digits:2}) + '.', 677, S);
      } else {
        H.heading(ctx, 'Small payments can extend repayment', K.format(M.balance,H.moneyFixed) + ' starting balance; ' + K.format(M.apr,H.percent) + ' APR; monthly interest, then payment.', S);
        const data = [M.minimum, M.fixed], colors = [C.coral, C.tealLt];
        data.forEach((d, i) => window.EXPLAIN.parts.fragment(ctx,String(['minimum','fixed'][i]),'group',null,()=> (H.part(ctx, S, i, 3, () => {
          const x = 60 + i * 620;
          H.panel(ctx, x, 155, 580, 140, colors[i], window.EXPLAIN.parts.hot(null,S.highlight === ['minimum', 'fixed'][i]) ? S.emphasis : 0);
          H.text(ctx, i === 0 ? 'Minimum: ' + K.format(M.minimumRate,H.percent) + ' or ' + K.format(M.minimumFloor,H.moneyFixed) : 'Fixed: ' + K.format(M.payment,H.moneyFixed) + ' / month', x + 20, 199, S, { color: colors[i] });
          H.text(ctx, d.status === 'paid' ? d.months + ' months; ' + K.format(d.interest,{...H.moneyFixed,digits:2,minDigits:2}) + ' interest' : d.status === 'non-amortizing' ? 'Payment does not reduce debt' : 'Unpaid after 1,200 months', x + 20, 253, S);
        }))));
        const xMax = Math.max(1, M.minimum.months, M.fixed.months), yMax = Math.max(1, M.balance, ...data.map((d) => Math.max(...d.rows.map((r) => r.balance))));
        H.chart(ctx, { box: [150, 348, 1040, 172], xMax, yMax, xTicks: [0, Math.round(xMax / 2), xMax].filter((v, i, a) => a.indexOf(v) === i), yTicks: [0, yMax], yFormat: (v) => K.format(v,H.moneyFixed),
          series: data.map((d, i) => ({ id: ['minimum','fixed'][i], points: d.rows.map((r) => [r.month, r.balance]), color: colors[i] })) }, S);
        H.text(ctx, 'Balance', 150, 333, S); H.text(ctx,'Months',670,602,S,H.center);
        H.note(ctx, 'Minimum = larger of floor or % of balance after interest.', 650, S);
        H.note(ctx, 'Final payment capped at amount due. No new charges or fees.', 694, S);
      }
    });
  }
  K.register('credit',{ draw, compound, payoff });
})();
