/* [markets] EXPLAIN.marketsLeverage.draw(ctx,V,{p,t,alpha,labels,highlight,
   equity:1000,borrowed:1000,change:-.2}). model(o) -> assets, debt, ending
   equity, P/L, returnOnEquity; compare identical starting equity unlevered.
   equity 100..10000; borrowed 0..2*equity; change -1..1 (fraction).
   Parts: funding/equity|debt, cash-only, leveraged, title, notes.
   Debt remains owed; negative equity is NOT clipped to zero. t pulses risk.
   Interest, fees and forced liquidation omitted; no live margin rules. */
(function(){'use strict';const H=window.EXPLAIN.marketsKit,C=window.FLAT.C;
  function model(o={}){
    const equity=H.value(o.equity,1000),borrowed=H.value(o.borrowed,1000),change=H.value(o.change,-.2);
    if(!H.valid(equity,100,10000)||!H.valid(borrowed,0,2*equity)||!H.valid(change,-1,1))return H.bad('Use equity 100..10000, debt <= 2x, change -1..1.');
    const assets=equity+borrowed,endingAssets=assets*(1+change),endingEquity=endingAssets-borrowed,profit=assets*change;
    return {ok:true,equity,borrowed,change,assets,endingAssets,endingEquity,profit,returnOnEquity:profit/equity,
      cashEnding:equity*(1+change),cashProfit:equity*change,leverage:assets/equity};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'Leverage magnifies gains and losses','Same starting equity; asset-price change '+H.pct(m.change));
    H.part(ctx,S,'funding','group',T=>{
      const width=1160*m.equity/m.assets;
      H.part(ctx,T,'equity','bar',U=>H.rect(ctx,U,60,158,width,42,C.teal,0));
      H.part(ctx,T,'debt','bar',U=>H.rect(ctx,U,60+width,158,1160-width,42,C.blue,0));
      H.text(ctx,T,'legend','Financed position: equity '+H.money(m.equity)+' + debt '+H.money(m.borrowed),60,248);
    });
    [['cash-only',60,'Cash only',m.equity,0,m.cashEnding,m.cashProfit,m.change],
      ['leveraged',660,H.num(m.leverage)+'x exposure',m.assets,m.borrowed,m.endingEquity,m.profit,m.returnOnEquity]].forEach(([id,x,title,assets,debt,end,profit,ret])=>H.part(ctx,S,id,'card',T=>{
      H.panel(ctx,T,x,282,560,307,id==='cash-only'?C.teal:C.blue);
      H.text(ctx,T,'heading',title,x+24,336,{size:42});
      H.text(ctx,T,'assets','Assets: '+H.money(assets*(1+m.change)),x+24,393);
      H.text(ctx,T,'debt','Debt still owed: '+H.money(debt),x+24,442,{color:C.textDim});
      H.text(ctx,T,'equity','Equity left: '+H.money(end),x+24,494,{color:end<0?C.coral:C.text});
      H.text(ctx,T,'profit','P/L '+H.signed(profit)+' ('+H.pct(ret)+')',x+24,552,{color:C.amber});
      if(id==='leveraged')H.dot(ctx,T,x+527,311,7,C.amber,true);
    }));
    H.footer(ctx,S,['Loss can exceed initial equity; debt remains owed.','Toy model: interest, fees and forced liquidation omitted.']);
  });}
  H.register('marketsLeverage',{draw,model});
})();
