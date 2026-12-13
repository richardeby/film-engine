/* EXPLAIN.caseReport.draw(ctx,V,{p,t,labels,highlight,events,title}).
   events: three short timeline labels; highlight:case|observation|followup.
   A descriptive single-case record, no treatment efficacy inferred. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('caseReport',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Case report', 'Describe one case in detail')));
    K.scope(ctx,H.scope3,() => (H.people(ctx, S, 155, 260, 1, 1, C.tealLt, [], 3)));
    K.scope(ctx,{id:'label-' + String('case'),kind:'label'},() => (H.call(ctx, S, 'case', 155, 390, 75, 510, 'One case')));
    const d = ['Presentation', 'Observation', 'Follow-up'], e = H.arr(S.events, d), keys = ['case', 'observation', 'followup'];
    for (let i = 0; i < 3; i++) {
      const x = 340 + i * 295;
      K.scope(ctx,{id:String(keys[i]),kind:'card'},() => (H.card(ctx, S, keys[i], x, 280, 260, 150, H.str(e[i], d[i]), i, 3, i % 2 ? C.indigo : C.tealDk)));
      if (i < 2) K.scope(ctx,{id:'edge-' + String(keys[i]),kind:'edge'},() => (H.arrow(ctx, S, keys[i], [[x + 260, 355], [x + 288, 355]], i, 3)));
    }
    K.scope(ctx,{id:"label-can-suggest-new-questions-or-rare-phenomena-without-a-compar",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Can suggest new questions or rare phenomena.\nWithout a comparison, it cannot establish treatment effects.')));
  })});
})();
