/* EXPLAIN.survivalShelterDesert.draw(ctx,V,o={p,t,alpha,labels,highlight,
   parts,only,except}). Shade concept, not a construction plan. t moves the
   ventilation cue; sun position and dimensions are illustrative. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Desert shelter • shade and airflow','Illustrative shelter • site choice comes first');
    H.sun(ctx,q,142,220);
    H.paint(ctx,q,'ground',()=>H.box(ctx,70,526,550,32,C.tealDk));
    H.group(ctx,'shade',()=>{
      H.paint(ctx,q,'supports',()=>{H.line(ctx,[[181,345],[181,525]],C.blueLt,12);H.line(ctx,[[545,310],[545,525]],C.blueLt,12);});
      H.paint(ctx,q,'canopy',()=>H.poly(ctx,[[147,338],[553,293],[593,333],[170,382]],H.color(q,'shade',C.teal)));
      H.paint(ctx,q,'shadow',()=>H.ellipse(ctx,365,516,170,20,C.ink));
      H.text(ctx,q,'label','Shade',350,286,{color:C.tealLt});
    });
    H.group(ctx,'airflow',()=>{H.flow(ctx,q,'breeze',[[100,443],[310,443],[570,443]],C.blueLt);
      H.text(ctx,q,'label','Airflow',310,499);});
    H.guide(ctx,q,'site','Reduce heat exposure',['Rest in shade.','Allow air to circulate.','Avoid flash-flood channels.','Check for falling hazards.','Protect against cold nights.']);
    H.footer(ctx,q,['Shade reduces solar heating; it does not cool like AC.',
      'Awareness only • no universal desert shelter design.']);
  });} H.register('survivalShelterDesert',{draw});})();
