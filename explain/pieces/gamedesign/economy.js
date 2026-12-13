/* EXPLAIN.gamedesignEconomy.draw(ctx,V,o={p,t,alpha,labels,highlight,
   initial:20,created:8,removed:5,step:2}). calculate(o) returns total at step 0,
   1 (faucet applied), 2 (sink applied). Nonnegative integers <=999; removal
   cannot exceed initial+created. No inflation claim. t moves symbolic dots;
   step alone changes balances. Parts: faucet,pool,sink,creation,removal,
   equation,trade (owns player-a/player-b/transfer/caption). */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,C=FLAT.C;
  function calculate(o={}){o=H.options(o);const initial=o.initial===undefined?20:o.initial,created=o.created===undefined?8:o.created,removed=o.removed===undefined?5:o.removed,step=o.step===undefined?2:o.step;if([initial,created,removed].some(n=>!Number.isInteger(n)||n<0||n>999)||![0,1,2].includes(step)||removed>initial+created)return {error:'Use valid coin counts and step 0, 1 or 2.'};return {initial,created,removed,step,added:step>=1?created:0,spent:step===2?removed:0,total:initial+(step>=1?created:0)-(step===2?removed:0)};}
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    H.heading(ctx,s,'Game economies: faucets and sinks','Closed example: one currency, no other flows.');
    H.subtitle(ctx,s,'Creation adds currency; destruction removes it');
    const m=calculate(s);if(m.error)return H.invalid(ctx,s,m.error);
    H.edge(ctx,s,'creation',[[396,315],[470,315]],C.amber,m.step>=1);
    H.edge(ctx,s,'removal',[[810,315],[884,315]],C.amber,m.step===2);
    H.card(ctx,s,'faucet',56,218,340,193,'Faucet','Quest reward\nCreates '+m.created+' coins');
    H.card(ctx,s,'pool',476,218,328,193,'Currency in play',m.total+' coins',C.blue);
    H.card(ctx,s,'sink',884,218,340,193,'Sink','NPC fee\nRemoves '+m.removed+' coins');
    (H.annotationEnabled(s, "balance-summary") ? H.text(ctx,s,'equation',m.initial+' + '+m.added+' − '+m.spent+' = '+m.total+' coins',640,473,42,'center',C.amber) : undefined);
    H.scope(ctx,s,'trade',()=>{
      H.card(ctx,s,'player-a',205,512,255,85,'Player A','');
      H.card(ctx,s,'player-b',820,512,255,85,'Player B','');
      H.edge(ctx,s,'transfer',[[477,551],[803,551]],C.blueLt);
      H.annotation(ctx,s,'caption','Player trade: total supply unchanged',640,634,36,'center',C.textDim);
    });
    return m;
  });}K.register('gamedesignEconomy',{draw,calculate},{prefix:'gamedesign'});
})();
