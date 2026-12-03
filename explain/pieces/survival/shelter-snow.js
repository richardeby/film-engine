/* EXPLAIN.survivalShelterSnow.draw(ctx,V,o={p,t,alpha,labels,highlight,
   parts,only,except}). Snow-shelter cutaway, NOT excavation/load guidance.
   Shell, chamber, ventilation, entrance and sleeping pad move independently.
   t animates an airflow cue; it is not a ventilation-rate simulation. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Snow shelter • concept cutaway','Training required • collapse and suffocation hazards');
    H.paint(ctx,q,'snow-ground',()=>H.box(ctx,64,520,555,44,C.blueLt));
    H.group(ctx,'shelter',()=>{
      H.paint(ctx,q,'shell',()=>{ctx.fillStyle=H.color(q,'shell',C.blueLt);ctx.beginPath();ctx.ellipse(338,520,246,275,0,Math.PI,2*Math.PI);ctx.closePath();ctx.fill();});
      H.paint(ctx,q,'chamber',()=>{ctx.fillStyle=C.ink;ctx.beginPath();ctx.ellipse(337,520,169,195,0,Math.PI,2*Math.PI);ctx.closePath();ctx.fill();});
      H.group(ctx,'entrance',()=>{H.paint(ctx,q,'opening',()=>H.box(ctx,475,483,135,45,C.ink));
        H.text(ctx,q,'label','Entrance',428,604);});
      H.group(ctx,'pad',()=>{H.paint(ctx,q,'insulation',()=>H.box(ctx,218,499,211,22,H.color(q,'pad',C.teal)));
        H.text(ctx,q,'label','Insulated pad',202,463);});
      H.group(ctx,'vent',()=>{H.paint(ctx,q,'opening',()=>H.line(ctx,[[366,350],[400,254]],C.ink,18));
        H.flow(ctx,q,'airflow',[[376,334],[406,230]],C.tealLt);
        H.text(ctx,q,'label','Keep vent open',259,204);});
    });
    H.guide(ctx,q,'hazards','Keep breathable air',['Keep entrance clear.','No flame or stove inside.','Snow can block ventilation.','Avoid avalanche terrain.','Snow strength must be','assessed by trained people.']);
    H.footer(ctx,q,['Snow insulates; this diagram cannot prove roof safety.',
      'Awareness only • not dimensions or building steps.']);
  });} H.register('survivalShelterSnow',{draw});})();
