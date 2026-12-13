/* [markets] EXPLAIN.marketsLongCall.draw(ctx,V,{p,t,alpha,labels,highlight,
   strike:50,premium:5,spot:60}). model(o): P/L=max(S-K,0)-premium.
   strike 1..500; premium .01..0.8*strike; spot 0..1000. All $ PER SHARE.
   Default at expiry: $10 payoff - $5 premium = $5 profit; break-even $55.
   Parts: axes, profit-curve, strike, breakeven, example, worked/row-0..5,
   title, notes. t only pulses the example marker. 100-share contract example.
   Expiry-only; no early exercise, option pricing, fees, tax or advice. */
(function(){'use strict';
const H=window.EXPLAIN.marketsKit, K=EXPLAIN.kit;
  K.register('marketsLongCall',{draw:(ctx,V,o={})=>H.drawPayoff(ctx,V,o,'call'),model:(o={})=>H.payoff('call',o)});
})();
