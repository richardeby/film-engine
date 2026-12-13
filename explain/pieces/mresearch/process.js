/* EXPLAIN.mresearchProcess.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,except}).
   highlight: question|design|collect|analyze|interpret|decide|iterate.
   Six-step simplified loop. t moves emphasis on highlighted edges only.
   Cards own heading/detail labels; connectors and iteration are separate parts. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit, K=EXPLAIN.kit;
  K.register('mresearchProcess',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    H.heading(ctx,S,'Market research: question to decision','Simplified loop; revisit steps as the evidence changes.');
    const cards=[['question','1  Question','What decision?\nWhat evidence?',52,170],['design','2  Design','Who and how?\nWhat measures?',470,170],['collect','3  Collect','Gather data;\ncheck quality.',888,170],['analyze','4  Analyze','Patterns and\nuncertainty',888,388],['interpret','5  Interpret','Explain why;\nweigh limits.',470,388],['decide','6  Decide','Act, test, or\nresearch more.',52,388]];
    const paths=[[[395,245],[455,245]],[[813,245],[873,245]],[[1058,320],[1058,373]],[[873,463],[828,463]],[[455,463],[410,463]]];
    paths.forEach((p,i)=>H.arrow(ctx,S,'link-'+cards[i][0],p,i,5));
    cards.forEach((c,i)=>H.panel(ctx,S,c[0],c[3],c[4],340,150,c[1],T=>H.text(ctx,T,'detail',c[2],c[3]+24,c[4]+95),i,6));
    H.arrow(ctx,S,'iterate',[[222,552],[222,586],[24,586],[24,140],[222,140],[222,157]]);
    H.note(ctx,S,'Evidence informs decisions; uncertainty remains.');
  })});
})();
