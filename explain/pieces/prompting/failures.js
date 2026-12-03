/* EXPLAIN.promptingFailures.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'hands'|'text',repair:0..1,...parts}).
   Hand diagram: four fingers + thumb is the authored corrected symbol; six
   digits is a deliberately invented error, not a model sample or prevalence
   claim. Text: invented CAFE lettering defect, followed by editable CAFE type.
   repair defaults clamp(t/3). Crossfade is a teaching transition, not inpainting.
   Parts: inspect,repair,workflow; hands have palm/finger-1..4/thumb/extra-digit. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  function hand(ctx,o,id,x,y,p,extra){H.part(ctx,o,id,'group',p,(q)=>{
    H.part(ctx,o,'palm','region',q,(r,h)=>H.box(ctx,x-57,y-40,114,120,r,h?C.coral:C.teal,null));
    [-42,-14,14,42].forEach((dx,i)=>H.part(ctx,o,'finger-'+(i+1),'region',q,(r,h)=>H.line(ctx,[[x+dx,y-30],[x+dx,y-135+[20,0,6,35][i]]],r,h?C.coral:C.tealLt,21)));
    H.part(ctx,o,'thumb','region',q,(r,h)=>H.line(ctx,[[x-45,y+28],[x-94,y-10]],r,h?C.coral:C.tealLt,25));
    // Deliberate sixth digit is isolated for teaching and removal.
    H.part(ctx,o,'extra-digit','region',q*extra,(r,h)=>H.line(ctx,[[x+53,y+22],[x+96,y-31]],r,h?C.amber:C.coral,21));
  });}
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    const text=o.mode==='text',u=H.unit(o.repair,F.clamp(o.t/3));
    H.heading(ctx,o,'Common failure modes: '+(text?'text':'hands'),'Inspect details; choose a repair, then check again');
    H.part(ctx,o,'inspect','group',o.p,(q,h)=>{
      H.box(ctx,60,175,540,345,q,C.navy,h?C.coral:C.dusk);
      (H.annotationEnabled(o, "defect-qualification") ? H.text(ctx,o,'heading','Illustrative defect',330,226,q,38,C.tealLt,'center') : undefined);
      if(text){
        H.part(ctx,o,'sign','region',q,(r,b)=>H.box(ctx,155,285,350,155,r,C.indigo,b?C.coral:C.blueLt));
        // Lettering is visible content and follows labels:false too.
        H.text(ctx,o,'lettering','CAFE?',330,388,q,64,C.coral,'center');
      }else hand(ctx,o,'hand',330,405,q,1);
    });
    H.part(ctx,o,'repair','group',o.p,(q,h)=>{
      H.box(ctx,680,175,540,345,q,C.navy,h?C.coral:C.dusk);
      (H.text(ctx,o,'heading',text?'Typeset after generation':'Inspect the repaired hand',950,226,q,36,C.tealLt,'center'));
      if(text){
        H.part(ctx,o,'sign','region',q,(r,b)=>H.box(ctx,775,285,350,155,r,C.indigo,b?C.coral:C.blueLt));
        H.text(ctx,o,'lettering-before','CAFE?',950,388,q*(1-u),64,C.coral,'center');
        H.text(ctx,o,'editable-lettering','CAFE',950,388,q*u,64,C.text,'center');
      }else hand(ctx,o,'hand',950,405,q,1-u);
    });
    H.edge(ctx,o,'inspect-to-repair',[[620,350],[658,350]],o.p);
    H.part(ctx,o,'workflow','group',o.p,q=>{
      H.annotation(ctx,o,'action',text?'Use editable type for exact wording.':'Try a clearer pose, a reference, or a local edit.',60,581,q,36,C.text);
      H.annotation(ctx,o,'check',text?'Proofread spelling and check layout.':'Check joints, finger count, grip and contact.',60,627,q,36,C.text);
    });
    H.note(ctx,o,'Schematic; no failure rate or automatic fix implied.');
  });}
  H.register('promptingFailures',draw);
})();
