/* EXPLAIN.survivalWaterSources.draw(ctx,V,o={p,t,alpha,labels,highlight,
   parts,only,except}). Finding/collecting water awareness; no purity inference
   from clarity or flow. t moves illustrative river marks, not water speed. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Find water • plan, collect, then treat','Clear or flowing water can still carry pathogens');
    H.group(ctx,'map',()=>{
      H.paint(ctx,q,'paper',()=>H.box(ctx,82,188,500,200,C.ink));
      H.paint(ctx,q,'terrain',()=>{H.line(ctx,[[110,330],[180,235],[252,308],[304,238],[374,300]],C.teal,7);});
      H.paint(ctx,q,'river',()=>H.line(ctx,[[430,207],[389,261],[444,308],[403,368]],H.color(q,'river',C.blue),16));
      H.flow(ctx,q,'flow',[[430,207],[389,261],[444,308],[403,368]],C.blueLt);
      H.text(ctx,q,'label','Map + local information',92,435);
    });
    H.group(ctx,'container',()=>{
      H.paint(ctx,q,'vessel',()=>{H.box(ctx,244,454,170,105,H.color(q,'container',C.tealDk));H.water(ctx,260,490,138,66);});
      H.text(ctx,q,'label','Collect → treat → cover',101,603);
    });
    H.guide(ctx,q,'choices','Choose the safest source',['Carry water when possible.','Use mapped sources.','Collect rain hygienically.','Avoid sewage, farm runoff','and chemical pollution.','Do not drink seawater.']);
    H.footer(ctx,q,['Do not risk a fall or flood to reach a water source.',
      'Boiling does not remove salts or toxic chemicals.']);
  });} H.register('survivalWaterSources',{draw});})();
