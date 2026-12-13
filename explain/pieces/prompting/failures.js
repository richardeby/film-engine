/* EXPLAIN.promptingFailures.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'hands'|'text',repair:0..1,...parts}).
   Hand diagram: four fingers + thumb is the authored corrected symbol; six
   digits is a deliberately invented error, not a model sample or prevalence
   claim. Text: invented CAFE lettering defect, followed by editable CAFE type.
   repair defaults clamp(t/3). Crossfade is a teaching transition, not inpainting.
   Parts: inspect,repair,workflow; hands have palm/finger-1..4/thumb/extra-digit. */
(function(){'use strict';
    const E=window.EXPLAIN,K=E.kit,H=E.promptingKit,F=window.FLAT,C=F.C;
  function hand(ctx,o,id,x,y,p,extra,detail=1,glow=0){H.part(ctx,o,id,'group',p,(q)=>{
    H.part(ctx,o,'palm','region',q,(r,h)=>H.box(ctx,x-57,y-40,114,120,r,h?C.coral:C.teal,null));
    [-42,-14,14,42].forEach((dx,i)=>H.part(ctx,o,'finger-'+(i+1),'region',q*detail,(r,h)=>H.line(ctx,[[x+dx,y-30],[x+dx,y-135+[20,0,6,35][i]]],r,h?C.coral:C.tealLt,21)));
    H.part(ctx,o,'thumb','region',q*detail,(r,h)=>H.line(ctx,[[x-45,y+28],[x-94,y-10]],r,h?C.coral:C.tealLt,25));
    // Deliberate sixth digit is isolated for teaching and removal.
    H.part(ctx,o,'extra-digit','region',q,(r,h)=>{
      const points=[[x+53,y+22],[x+53+43*(extra||1),y+22-53*(extra||1)]];
      if(glow>0){
        H.line(ctx,points,r,F.rgba(C.amber,.12*glow),37);
        H.line(ctx,points,r,F.rgba(C.amberCore,.22*glow),29);
      }
      H.line(ctx,points,r*(extra>0?1:0),h?C.amber:F.mixHex(C.coral,C.amberCore,glow),21*(extra||1));
    });
  });}
  function draw(ctx,V,options){H.draw(ctx,V,options,(o,time)=>{
    const text=o.mode==='text';
    
    // Full hands first; inspect the extra digit, carry the edit, then review.
    const u=K.number(o.repair,{fallback:text?F.clamp(o.t/3):H.ease(time,6.65,8.2),min:0,max:1});
    const defectGlow=H.ease(time,3.3,3.55)*(1-H.ease(time,4.2,4.55));
    H.heading(ctx,{...(o),p:text?o.p:1},'Common failure modes: '+(text?'text':'hands'),'Inspect details; choose a repair, then check again');
    H.part(ctx,o,'inspect','group',text?o.p:1,(q,h)=>{
      H.box(ctx,60,175,540,345,q,C.navy,h?C.coral:C.dusk);
      (H.annotationEnabled(o, "defect-qualification") ? H.text(ctx,o,'heading','Illustrative defect',330,226,q,38,C.tealLt,'center') : undefined);
      if(text){
        H.part(ctx,o,'sign','region',q,(r,b)=>H.box(ctx,155,285,350,155,r,C.indigo,b?C.coral:C.blueLt));
        // Lettering is visible content and follows labels:false too.
        H.text(ctx,o,'lettering','CAFE?',330,388,q,64,C.coral,'center');
      }else hand(ctx,o,'hand',330,405,q,1,1,defectGlow);
    });
    H.part(ctx,o,'repair','group',text?o.p:1,(q,h)=>{
      H.box(ctx,680,175,540,345,q,C.navy,h?C.coral:C.dusk);
      (H.text(ctx,o,'heading',text?'Typeset after generation':'Inspect the repaired hand',950,226,q,36,C.tealLt,'center'));
      if(text){
        H.part(ctx,o,'sign','region',q,(r,b)=>H.box(ctx,775,285,350,155,r,C.indigo,b?C.coral:C.blueLt));
        H.text(ctx,o,'lettering-before','CAFE?',950,388,q*(1-u),64,C.coral,'center');
        H.text(ctx,o,'editable-lettering','CAFE',950,388,q*u,64,C.text,'center');
      }else hand(ctx,o,'hand',950,405,q,1-u);
    });
    if(text)H.edge(ctx,o,'inspect-to-repair',[[620,350],[658,350]],o.p);else H.rail(ctx,o,'inspect-to-repair',[[620,350],[658,350]]);
    H.part(ctx,o,'workflow','group',text?o.p:1,q=>{
      H.annotation(ctx,o,'action',text?'Use editable type for exact wording.':'Try a clearer pose, a reference, or a local edit.',60,581,q,36,C.text);
      H.annotation(ctx,o,'check',text?'Proofread spelling and check layout.':'Check joints, finger count, grip and contact.',60,627,q*(text?1:1),36,C.text);
    });
    if(!text){
      H.carrier(ctx,o,'inspection-flow',[[260,255],[410,255],[426,374]],time,1.2,3.3);
      H.arrival(ctx,o,'defect-arrival',[370,355,70,80],time,3.3);
      H.carrier(ctx,o,'repair-flow',[[426,374],[640,374],[1046,374]],time,4.6,6.5);
      H.arrival(ctx,o,'repair-arrival',[990,355,70,80],time,6.5);
      // One checker visits the four fingertips and thumb, entirely above the
      // panel bottoms. Its numeric pill counts the existing five-digit fact.
      const tips=[[908,290],[936,270],[964,276],[992,305],[856,395]];
      const countStart=8.7,step=.95;
      const index=Math.min(4,Math.max(0,Math.floor((time-countStart)/step)));
      const start=countStart+index*step,arrival=start+.55;
      const to=tips[index];
      // Retain the same review-flow ID throughout travel and its stationary
      // count. One continuous carrier avoids a new token popping in per digit.
      H.part(ctx,o,'review-flow','mark',1,(q,h)=>{
        if(time<countStart||time>=13.7)return;
        const at=t=>{
          const k=Math.min(4,Math.max(0,Math.floor((t-countStart)/step)));
          return E.motion.moverPoint([k?tips[k-1]:[1046,374],tips[k]],H.ease(t,countStart+k*step,countStart+k*step+.55));
        };
        const opacity=H.ease(time,countStart,countStart+.15)*(1-H.ease(time,13.5,13.7));
        const count=Math.min(5,Math.max(1,Math.floor((time-countStart-.55)/step)+1));
        E.motion.mover(ctx,time,{start:countStart,end:13.7,position:at,label:String(count),
          alpha:q*opacity,color:h?C.coral:C.amber,trail:.25*16/Math.max(14,K.number(o.duration,{fallback:16}))});
      });
      H.arrival(ctx,o,'review-arrival',[to[0]-22,to[1]-22,44,44],time,arrival);
    }
    // The complete review checklist is present from the opening frame.
    const limits=text?o.p:1;
    ctx.save();ctx.translate(0,text?0:-12*(1-F.ease.out(limits)));
    H.note(ctx,{...(o),p:limits},'Schematic; no failure rate or automatic fix implied.');
    ctx.restore();
  },options?.mode!=='text');}
  K.register('promptingFailures',{draw});
})();
