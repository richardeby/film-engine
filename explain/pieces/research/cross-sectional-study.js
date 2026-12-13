/* EXPLAIN.crossSectionalStudy.draw(ctx,V,{p,t,labels,highlight,variables,title}).
   variables: two short labels. highlight:snapshot|exposure|outcome.
   One sampling window; no temporal ordering or causal conclusion implied. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('crossSectionalStudy',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Cross-sectional study', 'Measure a population sample in one time window')));
    K.scope(ctx,H.scope3,() => (H.people(ctx, S, 120, 205, 24, 6, C.tealLt)));
    K.scope(ctx,{id:'edge-' + String('snapshot'),kind:'edge'},() => (H.arrow(ctx, S, 'snapshot', [[370, 340], [500, 340]], 1, 3)));
    K.scope(ctx,{id:String('snapshot'),kind:'card'},() => (H.card(ctx, S, 'snapshot', 520, 190, 230, 330, 'One\nsnapshot', 1, 3)));
    const v = H.arr(S.variables, ['Exposure', 'Outcome']);
    K.scope(ctx,{id:String('exposure'),kind:'card'},() => (H.card(ctx, S, 'exposure', 860, 200, 330, 120, H.str(v[0], 'Exposure'), 2, 3)));
    K.scope(ctx,{id:String('outcome'),kind:'card'},() => (H.card(ctx, S, 'outcome', 860, 400, 330, 120, H.str(v[1], 'Outcome'), 2, 3, C.indigo)));
    K.scope(ctx,{id:'edge-' + String('exposure'),kind:'edge'},() => (H.arrow(ctx, S, 'exposure', [[750, 300], [850, 260]], 2, 3)));
    K.scope(ctx,{id:'edge-' + String('outcome'),kind:'edge'},() => (H.arrow(ctx, S, 'outcome', [[750, 410], [850, 460]], 2, 3)));
    K.scope(ctx,{id:'label-' + String('snapshot'),kind:'label'},() => (H.call(ctx, S, 'snapshot', 635, 520, 450, 570, 'At the same time')));
    K.scope(ctx,{id:"label-can-estimate-prevalence-with-appropriate-sampling-usually-ca",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Can estimate prevalence with appropriate sampling.\nUsually cannot tell which came first.')));
  })});
})();
