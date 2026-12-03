/* EXPLAIN.survivalShelterJungle.draw(ctx,V,o={p,t,alpha,labels,highlight,
   parts,only,except}). Raised hammock, rain fly, net and insulation.
   Suspension is schematic, not a knot, tree-strength or load specification.
   t moves symbolic raindrops; all attachment geometry remains fixed. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Humid tropics • hammock shelter','Rain protection • insects • damp ground');
    H.paint(ctx,q,'ground',()=>H.box(ctx,64,552,555,27,C.tealDk));
    H.paint(ctx,q,'supports',()=>{H.box(ctx,110,188,24,360,C.tealDk);H.box(ctx,568,188,24,360,C.tealDk);});
    H.group(ctx,'fly',()=>{H.paint(ctx,q,'fabric',()=>H.poly(ctx,[[140,316],[350,225],[570,316]],H.color(q,'fly',C.teal)));
      H.text(ctx,q,'label','Rain fly',276,193);});
    H.group(ctx,'net',()=>{H.paint(ctx,q,'mesh',()=>{H.poly(ctx,[[185,332],[515,332],[492,440],[210,440]],window.FLAT.rgba(C.blueLt,.13));
      for(let i=0;i<9;i++)H.line(ctx,[[200+i*36,334],[213+i*33,436]],C.blueLt,1);});
      H.text(ctx,q,'label','Insect net',244,364);});
    H.group(ctx,'hammock',()=>{
      H.paint(ctx,q,'straps',()=>{H.line(ctx,[[122,339],[218,429]],C.blueLt,5);H.line(ctx,[[487,429],[580,339]],C.blueLt,5);});
      H.paint(ctx,q,'bed',()=>H.poly(ctx,[[205,411],[350,455],[501,411],[466,461],[348,488],[237,462]],H.color(q,'hammock',C.blue)));
      H.text(ctx,q,'label','Hammock',251,530);
    });
    H.paint(ctx,q,'rain',()=>{for(let i=0;i<7;i++){const x=190+i*51,y=211+F.mod(q.t*36+i*19,76);H.line(ctx,[[x,y],[x-5,y+12]],C.blueLt,2);}},'mark');
    H.guide(ctx,q,'site','Choose safe supports',['Check trees and branches.','Stay above wet ground.','Avoid flood paths.','Use a net and rain fly.','Add insulation underneath','when conditions are cool.']);
    H.footer(ctx,q,['A raised bed does not remove all wildlife or cold risk.',
      'Awareness only • use trained suspension techniques.']);
  });} H.register('survivalShelterJungle',{draw});})();
