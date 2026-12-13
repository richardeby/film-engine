/* EXPLAIN.randomizedTrial.draw(ctx,V,{p,t,labels,highlight,mode,arms,title}).
   mode:'allocation' (default)|'blinding'; arms:[short intervention,short control].
   highlight: randomize|treatment|control|compare|blind. Schematic equal-size groups;
   pictograms carry no patient outcome data. Blinding is shown only where feasible. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('randomizedTrial',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Randomised controlled trial', S.mode === 'blinding' ? 'Keep assignment unknown where feasible' : 'Assign by chance, then compare outcomes')));
    const arms = H.arr(S.arms, ['Intervention', 'Control']);
    if (S.mode === 'blinding') {
      K.scope(ctx,{id:String('treatment'),kind:'card'},() => (H.card(ctx, S, 'treatment', 70, 180, 320, 90, H.str(arms[0], 'Intervention'), 0, 4)));
      K.scope(ctx,{id:String('control'),kind:'card'},() => (H.card(ctx, S, 'control', 70, 330, 320, 90, H.str(arms[1], 'Control'), 1, 4, C.indigo)));
      K.scope(ctx,{id:'edge-' + String('blind'),kind:'edge'},() => (H.arrow(ctx, S, 'blind', [[390, 225], [520, 225], [520, 280]], 1, 4)));
      K.scope(ctx,{id:'edge-' + String('blind'),kind:'edge'},() => (H.arrow(ctx, S, 'blind', [[390, 375], [520, 375], [520, 320]], 1, 4)));
      K.scope(ctx,{id:String('blind'),kind:'card'},() => (H.card(ctx, S, 'blind', 450, 280, 250, 100, 'Coded\nassignment', 2, 4)));
      K.scope(ctx,{id:'edge-' + String('blind'),kind:'edge'},() => (H.arrow(ctx, S, 'blind', [[700, 330], [790, 330]], 2, 4)));
      K.scope(ctx,{id:String('blind'),kind:'card'},() => (H.card(ctx, S, 'blind', 800, 180, 390, 280, 'Participants\nCare team\nOutcome assessors', 3, 4, C.indigo)));
      K.scope(ctx,{id:'label-' + String('blind'),kind:'label'},() => (H.call(ctx, S, 'blind', 700, 330, 480, 545, 'Blinding reduces expectation effects')));
      K.scope(ctx,{id:"label-allocation-concealment-prevents-foreknowledge-at-enrolment-b",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Allocation concealment prevents foreknowledge at enrolment.\nBlinding concerns who knows assignment after allocation.')));
    } else {
      K.scope(ctx,{id:String('eligible'),kind:'card'},() => (H.card(ctx, S, 'eligible', 55, 275, 225, 120, 'Eligible\nparticipants', 0, 5)));
      K.scope(ctx,H.scope3,() => (H.people(ctx, S, 85, 440, 8, 4, C.tealLt)));
      K.scope(ctx,{id:'edge-' + String('randomize'),kind:'edge'},() => (H.arrow(ctx, S, 'randomize', [[280, 335], [345, 335]], 0, 5)));
      K.scope(ctx,{id:String('randomize'),kind:'card'},() => (H.card(ctx, S, 'randomize', 355, 275, 260, 120, 'Random\nassignment', 1, 5)));
      K.scope(ctx,{id:'label-' + String('randomize'),kind:'label'},() => (H.call(ctx, S, 'randomize', 485, 275, 355, 180, 'Chance allocation')));
      K.scope(ctx,{id:'edge-' + String('randomize'),kind:'edge'},() => (H.arrow(ctx, S, 'randomize', [[615, 310], [665, 310], [665, 210], [710, 210]], 1, 5)));
      K.scope(ctx,{id:'edge-' + String('randomize'),kind:'edge'},() => (H.arrow(ctx, S, 'randomize', [[615, 360], [665, 360], [665, 460], [710, 460]], 1, 5)));
      K.scope(ctx,{id:String('treatment'),kind:'card'},() => (H.card(ctx, S, 'treatment', 720, 155, 260, 110, H.str(arms[0], 'Intervention'), 2, 5)));
      K.scope(ctx,{id:String('control'),kind:'card'},() => (H.card(ctx, S, 'control', 720, 405, 260, 110, H.str(arms[1], 'Control'), 3, 5, C.indigo)));
      K.scope(ctx,H.scope3,() => (H.people(ctx, S, 755, 290, 4, 4, C.tealLt))); K.scope(ctx,H.scope3,() => (H.people(ctx, S, 755, 540, 4, 4, C.blueLt)));
      K.scope(ctx,{id:'edge-' + String('compare'),kind:'edge'},() => (H.arrow(ctx, S, 'compare', [[980, 210], [1060, 210], [1060, 300]], 3, 5)));
      K.scope(ctx,{id:'edge-' + String('compare'),kind:'edge'},() => (H.arrow(ctx, S, 'compare', [[980, 460], [1060, 460], [1060, 390]], 3, 5)));
      K.scope(ctx,{id:String('compare'),kind:'card'},() => (H.card(ctx, S, 'compare', 995, 300, 230, 90, 'Compare\noutcomes', 4, 5)));
      K.scope(ctx,{id:"label-randomisation-balances-confounders-on-average-a-control-may-",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Randomisation balances confounders on average.\nA control may use placebo, usual care or another treatment.')));
    }
  })});
})();
