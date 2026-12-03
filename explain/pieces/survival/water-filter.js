/* EXPLAIN.survivalWaterFilter.draw(ctx,V,o={p,t,alpha,labels,highlight,
   parts,only,except}). A certified portable filter schematic, not a DIY filter.
   Pores/particles enlarged. t moves water cue; no performance/rate claim.
   Protozoa/bacteria/viruses require product-specific verified capabilities. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Safer water • understand your filter','Cloth straining is not pathogen treatment');
    H.group(ctx,'source',()=>{H.paint(ctx,q,'water',()=>H.water(ctx,114,182,430,93));
      H.text(ctx,q,'label','Untreated water',184,161);});
    H.group(ctx,'filter',()=>{
      H.paint(ctx,q,'housing',()=>H.box(ctx,158,301,345,140,H.color(q,'filter',C.tealDk)));
      H.paint(ctx,q,'membrane',()=>{for(let i=0;i<8;i++)H.line(ctx,[[183+i*40,316],[183+i*40,425]],C.tealLt,13);});
      H.text(ctx,q,'label','Rated filter',219,487);
    });
    H.flow(ctx,q,'inlet',[[471,276],[471,301]],C.blueLt);
    H.flow(ctx,q,'outlet',[[471,442],[471,518]],C.blueLt);
    H.group(ctx,'receiver',()=>{H.paint(ctx,q,'container',()=>H.water(ctx,147,519,366,84));
      H.text(ctx,q,'label','Check treatment needs',121,640);});
    H.guide(ctx,q,'limits','Read the exact rating',['Many microfilters remove','protozoa and bacteria.','Most do not remove viruses.','Add disinfection when','virus protection is needed.','Follow product instructions.']);
    H.footer(ctx,q,['', 'Filtering does not guarantee chemical safety.']);
  });} H.register('survivalWaterFilter',{draw});})();
