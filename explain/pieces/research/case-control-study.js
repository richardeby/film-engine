/* EXPLAIN.caseControlStudy.draw(ctx,V,{p,t,labels,highlight,exposure,title}).
   highlight: cases|controls|lookBack. Controls represent the source population;
   arrows show investigation of prior exposure, not reversal of causal time. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('caseControlStudy',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Case-control study', 'Select by outcome; compare earlier exposure')));
    K.scope(ctx,{id:String('lookBack'),kind:'card'},() => (H.card(ctx, S, 'lookBack', 65, 195, 350, 115, H.str(S.exposure, 'Prior exposure?'), 2, 3)));
    K.scope(ctx,{id:String('lookBack'),kind:'card'},() => (H.card(ctx, S, 'lookBack', 65, 425, 350, 115, H.str(S.exposure, 'Prior exposure?'), 2, 3, C.indigo)));
    K.scope(ctx,{id:String('cases'),kind:'card'},() => (H.card(ctx, S, 'cases', 820, 195, 380, 115, 'Cases\nWith the outcome', 0, 3)));
    K.scope(ctx,{id:String('controls'),kind:'card'},() => (H.card(ctx, S, 'controls', 820, 425, 380, 115, 'Controls\nFrom the source', 1, 3, C.indigo)));
    K.scope(ctx,{id:'edge-' + String('lookBack'),kind:'edge'},() => (H.arrow(ctx, S, 'lookBack', [[800, 250], [435, 250]], 2, 3)));
    K.scope(ctx,{id:'edge-' + String('lookBack'),kind:'edge'},() => (H.arrow(ctx, S, 'lookBack', [[800, 480], [435, 480]], 2, 3)));
    K.scope(ctx,{id:'label-' + String('lookBack'),kind:'label'},() => (H.call(ctx, S, 'lookBack', 620, 250, 465, 358, 'Look back', 'compare exposure')));
    K.scope(ctx,{id:"label-controls-should-represent-the-population-that-produced-cases",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Controls should represent the population that produced cases.\nCase/control counts alone do not give population risk.')));
  })});
})();
