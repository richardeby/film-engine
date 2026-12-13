/* EXPLAIN.cohortStudy.draw(ctx,V,{p,t,labels,highlight,exposure,outcome,title}).
   highlight: exposed|unexposed|follow|outcome. Short custom exposure/outcome labels.
   Conceptual follow-up, no rates inferred from icon counts; prospective example. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('cohortStudy',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Cohort study', 'Group by exposure; observe outcomes over time')));
    K.scope(ctx,{id:String('exposed'),kind:'card'},() => (H.card(ctx, S, 'exposed', 65, 190, 300, 100, H.str(S.exposure, 'Exposed'), 0, 4)));
    K.scope(ctx,{id:String('unexposed'),kind:'card'},() => (H.card(ctx, S, 'unexposed', 65, 400, 300, 100, 'Not exposed', 1, 4, C.indigo)));
    K.scope(ctx,H.scope3,() => (H.people(ctx, S, 410, 205, 5, 5, C.tealLt))); K.scope(ctx,H.scope3,() => (H.people(ctx, S, 410, 415, 5, 5, C.blueLt)));
    K.scope(ctx,{id:'edge-' + String('follow'),kind:'edge'},() => (H.arrow(ctx, S, 'follow', [[625, 240], [870, 240]], 2, 4)));
    K.scope(ctx,{id:'edge-' + String('follow'),kind:'edge'},() => (H.arrow(ctx, S, 'follow', [[625, 450], [870, 450]], 2, 4)));
    K.scope(ctx,{id:String('outcome'),kind:'card'},() => (H.card(ctx, S, 'outcome', 890, 190, 310, 100, H.str(S.outcome, 'Outcome?'), 3, 4)));
    K.scope(ctx,{id:String('outcome'),kind:'card'},() => (H.card(ctx, S, 'outcome', 890, 400, 310, 100, H.str(S.outcome, 'Outcome?'), 3, 4, C.indigo)));
    K.scope(ctx,{id:'label-' + String('follow'),kind:'label'},() => (H.call(ctx, S, 'follow', 720, 240, 620, 350, 'Follow over time')));
    K.scope(ctx,{id:"label-can-compare-incidence-confounding-may-remain-simplified-pros",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Can compare incidence; confounding may remain.\nSimplified prospective example; cohorts can use past records.')));
  })});
})();
