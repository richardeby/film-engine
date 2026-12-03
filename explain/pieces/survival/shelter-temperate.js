/* EXPLAIN.survivalShelterTemperate.draw(ctx,V,o={p,t,alpha,labels,highlight,
   parts,only,except}). Tarp lean-to: roof, supports, ground insulation and wind.
   t moves wind cue. Schematic open shelter, not storm-rated construction. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Temperate shelter • a simple lean-to','Block wind and rain • insulate from the ground');
    H.paint(ctx,q,'ground',()=>H.box(ctx,64,538,560,32,C.tealDk));
    H.group(ctx,'lean-to',()=>{
      H.paint(ctx,q,'supports',()=>{H.line(ctx,[[438,282],[438,537]],C.blueLt,12);H.line(ctx,[[542,310],[542,537]],C.blueLt,12);});
      H.group(ctx,'roof',()=>{H.paint(ctx,q,'tarp',()=>H.poly(ctx,[[130,522],[438,276],[561,306],[264,541]],H.color(q,'roof',C.teal)));
        H.text(ctx,q,'label','Sloping tarp',110,287);});
      H.group(ctx,'pad',()=>{H.paint(ctx,q,'insulation',()=>H.box(ctx,318,511,263,22,H.color(q,'pad',C.blue)));
        H.text(ctx,q,'label','Ground insulation',276,598);});
    });
    H.flow(ctx,q,'wind',[[75,375],[163,375],[206,416]],C.blueLt);
    H.guide(ctx,q,'site','Match shelter to weather',['Place back toward wind.','Keep runoff out of bed.','Avoid dead overhead limbs.','Choose ground above','likely floodwater.','Open face loses heat.']);
    H.footer(ctx,q,['A lean-to gives limited protection in severe weather.',
      'Awareness only • no fire is shown near the shelter.']);
  });} H.register('survivalShelterTemperate',{draw});})();
