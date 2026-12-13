/* EXPLAIN.mresearchSources.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,except}).
   highlight: primary|secondary|combine. Fixed examples of data provenance,
   not a ranking of quality or a quantitative/qualitative split. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 K.register('mresearchSources',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  H.heading(ctx,S,'Primary and secondary research','Choose sources that fit the question. Check both for bias.');
  const data=[['primary','Primary','Collect for this study','Survey your users\nInterview customers\nObserve a task','Tailored to the question;\nrequires collection.',52,C.tealDk],['secondary','Secondary','Use existing evidence','Published statistics\nEarlier company records\nExisting research reports','Check date, definitions,\ncoverage and provenance.',666,C.indigo]];
  data.forEach((d,i)=>H.panel(ctx,S,d[0],d[5],168,562,384,d[1],T=>{
    H.text(ctx,T,'definition',d[2],d[5]+24,267,H.amber);
    H.text(ctx,T,'examples',d[3],d[5]+24,324);
    H.text(ctx,T,'checks',d[4],d[5]+24,476,H.dim);
  },i,2,d[6]));
  H.annotation(ctx,S,'combine','Combine sources; compare where they agree or differ.',52,597,H.amber);
  H.note(ctx,S,'Either can be qualitative or quantitative.\nCheck the quality and relevance of both.');
 })});
})();
