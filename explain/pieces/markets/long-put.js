/* [markets] EXPLAIN.marketsLongPut.draw(ctx,V,{p,t,alpha,labels,highlight,
   strike:50,premium:5,spot:40}). model(o): P/L=max(K-S,0)-premium.
   strike 1..500; premium .01..0.8*strike; spot 0..1000. All $ PER SHARE.
   Default at expiry: $10 payoff - $5 premium = $5 profit; break-even $45.
   Max loss $5; max profit $45 at S=0. 100-share contract example.
   Parts: axes, profit-curve, strike, breakeven, example, worked/row-0..5,
   title, notes. t pulses the marker, not a price forecast. Expiry-only. */
(function(){'use strict';
const H=window.EXPLAIN.marketsKit, K=EXPLAIN.kit;
  K.register('marketsLongPut',{draw:(ctx,V,o={})=>H.drawPayoff(ctx,V,o,'put'),model:(o={})=>H.payoff('put',o)});
})();
