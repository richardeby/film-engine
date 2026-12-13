/* EXPLAIN.gamedesignFeedbackLoops.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'positive'|'negative'}). Positive default; negative is a catch-up example.
   Signs encode same/opposite directional effects, all else equal, not good/bad.
   Parts: resource/upgrades/earning or gap/boost/recovery; forward-1/2,return,
   sign-1/2/return. t is a reading cue, not a stability or growth simulation. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,C=FLAT.C;
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    const neg=s.mode==='negative';
    H.heading(ctx,s,neg?'Negative feedback: balancing':'Positive feedback: reinforcing','Signs describe direction, not good or bad.');
    H.subtitle(ctx,s,neg?'Example: help that grows with the gap behind':'Example: an advantage that feeds further gains');
    const items=neg?[['gap','Gap behind','Distance to leader'],['boost','Catch-up boost','Extra speed'],['recovery','Recovery rate','Close the gap']]:[['resource','Resources','Spendable coins'],['upgrades','Upgrades','Earning power'],['earning','Earning rate','Coins per minute']];
    H.edge(ctx,s,'forward-1',[[414,347],[454,347]]);
    H.edge(ctx,s,'forward-2',[[822,347],[862,347]]);
    H.edge(ctx,s,'return',[[1048,443],[1048,548],[232,548],[232,443]],C.blueLt);
    H.text(ctx,s,'sign-1','+',434,312,40,'center',C.amber);
    H.text(ctx,s,'sign-2','+',842,312,40,'center',C.amber);
    H.text(ctx,s,'sign-return',neg?'−':'+',200,494,40,'center',C.amber);
    items.forEach(([id,title,body],i)=>H.card(ctx,s,id,56+i*408,260,352,180,title,body,i===1?C.blue:C.teal));
    H.annotation(ctx,s,'meaning',neg?'Recovery reduces the gap behind.':'More income replenishes resources.',640,510,36,'center');
    H.annotation(ctx,s,'limit',neg?'Balancing can oppose change; stability is not assured.':'Reinforcing can amplify gains or losses.',640,610,36,'center',C.textDim);
  });}K.register('gamedesignFeedbackLoops',{draw},{prefix:'gamedesign'});
})();
