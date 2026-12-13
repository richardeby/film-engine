/* EXPLAIN.methodCycle.draw(ctx,V,{p,t,labels,highlight,steps,title}).
   steps: seven short labels; highlight: question|hypothesis|prediction|test|
   analysis|conclusion|newQuestions. Arrows show a simplified iterative route. */
(function () {
  'use strict';
  const H = EXPLAIN.research, K=EXPLAIN.kit;
  const defaults = ['Question', 'Hypothesis', 'Prediction', 'Test', 'Analysis', 'Conclusion', 'New\nquestions'];
  const keys = ['question', 'hypothesis', 'prediction', 'test', 'analysis', 'conclusion', 'newQuestions'];
  K.register('methodCycle',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Science is an iterative cycle', 'A useful route through research — simplified')));
    const positions = [[85, 180], [435, 180], [815, 180], [905, 365], [600, 480], [260, 480], [50, 345]];
    const links = [[[315, 225], [430, 225]], [[665, 225], [810, 225]], [[1045, 270], [1045, 360]],
      [[990, 455], [990, 525], [835, 525]], [[600, 525], [495, 525]], [[260, 525], [165, 525], [165, 440]], [[165, 345], [165, 275]]];
    links.forEach((p, i) => K.scope(ctx,{id:'edge-' + String(keys[i]),kind:'edge'},() => (H.arrow(ctx, S, keys[i], p, i, 7))));
    positions.forEach((p, i) => K.scope(ctx,{id:String(keys[i]),kind:'card'},() => (H.card(ctx, S, keys[i], p[0], p[1], 230, i === 6 ? 95 : 90,
      H.str(H.arr(S.steps, defaults)[i], defaults[i]), i, 7))));
    K.scope(ctx,{id:'label-' + String('test'),kind:'label'},() => (H.call(ctx, S, 'test', 910, 390, 540, 354, 'Test a prediction', null, 'left')));
    K.scope(ctx,{id:"label-results-can-revise-ideas-methods-and-the-next-question",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Results can revise ideas, methods and the next question.')));
  })});
})();
