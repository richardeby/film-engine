/* EXPLAIN.survivalWaterChemical.draw(ctx,V,o={p,t,alpha,labels,highlight,
   phase:'treat'|'wait',parts,only,except}). Label-led chemical disinfection;
   no invented dose or universal wait time. One drawn tablet is an icon, NOT
   a dose. t pulses a waiting cue, never marks treatment complete. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const wait=o.phase==='wait';
    H.header(ctx,q,'Safer water • chemical treatment','Dose and contact time depend on the product');
    H.group(ctx,'product',()=>{H.paint(ctx,q,'bottle',()=>{H.box(ctx,101,228,160,231,H.color(q,'product',C.tealDk));H.box(ctx,127,194,108,39,C.teal);});
      H.content(ctx,q,'label','Read',137,318);H.content(ctx,q,'label-2','label',134,365);});
    H.group(ctx,'water',()=>{H.paint(ctx,q,'container',()=>{H.box(ctx,346,329,234,228,C.tealDk);H.water(ctx,365,408,196,131);});
      H.text(ctx,q,'label','Known volume',325,603);});
    H.group(ctx,'dose',()=>{H.paint(ctx,q,'symbol',()=>{H.dot(ctx,464,275,26,H.color(q,'dose',C.blueLt));H.line(ctx,[[451,275],[477,275]],C.blue,4);});
      H.text(ctx,q,'label','Dose icon only',331,209);});
    H.group(ctx,'contact-time',()=>{H.paint(ctx,q,'clock',()=>{H.dot(ctx,185,555,49,C.indigo);H.line(ctx,[[185,521],[185,555],[213,555]],H.color(q,'contact-time',C.amber),6);H.dot(ctx,185,555,6+2*Math.sin(q.t*2),C.amber);},'mark');});
    H.guide(ctx,q,'instructions',wait?'Wait the FULL label time':'Follow the product label',[
      'Match dose to volume.','Cloudy? Clarify first.','Cold or cloudy water can','need longer contact time.','Check parasite coverage.','Keep treated water clean.']);
    H.footer(ctx,q,['Cryptosporidium resists some chemical treatments.',
      'No dose or safe-to-drink timer is implied here.']);
  });} H.register('survivalWaterChemical',{draw});})();
