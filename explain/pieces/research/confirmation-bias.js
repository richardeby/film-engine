/* EXPLAIN.confirmationBias.draw(ctx,V,{p,t,labels,highlight,mode,title}).
   mode:'selective'|'balanced'; highlight:belief|support|challenge|review.
   Document icons are evidence examples, not proof counts or quality scores. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('confirmationBias',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const balanced = S.mode === 'balanced';
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Confirmation bias', balanced ? 'Deliberately examine evidence that challenges the belief' : 'Favouring evidence that agrees with an existing belief')));
    K.scope(ctx,{id:String('belief'),kind:'card'},() => (H.card(ctx, S, 'belief', 65, 245, 285, 150, 'Existing\nbelief', 0, 3)));
    K.scope(ctx,{id:String('support'),kind:'card'},() => (H.card(ctx, S, 'support', 510, 175, 310, 120, 'Supporting\nevidence', 1, 3)));
    K.scope(ctx,{id:String('challenge'),kind:'card'},() => (H.card(ctx, S, 'challenge', 510, 425, 310, 120, 'Challenging\nevidence', 1, 3, C.indigo)));
    K.scope(ctx,{id:'edge-' + String('support'),kind:'edge'},() => (H.arrow(ctx, S, 'support', [[350, 285], [495, 235]], 1, 3)));
    K.scope(ctx,{id:'edge-' + String('challenge'),kind:'edge'},() => (H.arrow(ctx, S, 'challenge', [[350, 365], [495, 485]], 1, 3, balanced ? undefined : [8, 8])));
    K.scope(ctx,{id:String('review'),kind:'card'},() => (H.card(ctx, S, 'review', 945, 245, 270, 160, balanced ? 'Weigh both\non quality' : 'Selective\nattention', 2, 3)));
    K.scope(ctx,{id:'edge-' + String('support'),kind:'edge'},() => (H.arrow(ctx, S, 'support', [[820, 235], [930, 290]], 2, 3)));
    K.scope(ctx,{id:'edge-' + String('challenge'),kind:'edge'},() => (H.arrow(ctx, S, 'challenge', [[820, 485], [930, 380]], 2, 3, balanced ? undefined : [8, 8])));
    K.scope(ctx,{id:'label-' + String('challenge'),kind:'label'},() => (H.call(ctx, S, 'challenge', 875, 435, 1195, 585, balanced ? 'Test alternatives' : 'Often discounted', null, 'left')));
    K.scope(ctx,{id:"label-search-interpretation-and-memory-can-all-be-selective-contra",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Search, interpretation and memory can all be selective.\nContrary evidence still needs the same quality checks.')));
  })});
})();
