/* [markets] EXPLAIN.marketsCoveredCall.draw(ctx,V,{p,t,alpha,labels,highlight,
   strike:50,premium:5,stockCost:50,spot:60}). model(o) computes combined P/L:
   S-stockCost+premium-max(S-K,0). Own 100 shares + sell one matching call.
   All numbers per share. Same bounds as long call; additionally premium <
   stockCost <= strike+premium. Default profit capped at $5; downside to -$45.
   Parts: axes, profit-curve, strike, breakeven, example, worked/row-0..5,
   title, notes. t pulses attention. Excludes early assignment, dividends,
   fees, taxes, interest. No claim that premium makes stock ownership safe. */
(function(){'use strict';
const H=window.EXPLAIN.marketsKit, K=EXPLAIN.kit;
  K.register('marketsCoveredCall',{draw:(ctx,V,o={})=>H.drawPayoff(ctx,V,o,'covered'),model:(o={})=>H.payoff('covered',o)});
})();
