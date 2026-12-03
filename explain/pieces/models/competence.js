/* EXPLAIN.modelsCompetence.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'calibrated'|'overconfident',parts,only,except}). Default calibrated.
   Parts: domain/{field,tested,claim,caption,tested-label,claim-label},
   evidence, next-step. Regions are symbolic; area is not knowledge quantity.
   The confidence outline can exceed the evidence-backed region; no skill growth
   is implied by time. t breathes only the confidence outline's emphasis. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C,P=EXPLAIN.parts;
  H.register('modelsCompetence',(ctx,s)=>{
    const mode=s.mode===undefined?'calibrated':s.mode;
    if(!['calibrated','overconfident'].includes(mode))return H.error(ctx,s,'mode: calibrated or overconfident');
    const r=mode==='overconfident'?205:142;
    H.heading(ctx,s,'Circle of competence','Distinguish tested skill from confidence.');
    H.group(ctx,'domain','region',()=>{
      H.paint(ctx,s,'field','region',(q,hi)=>{if(q)H.dot(ctx,335,365,220,hi?C.coral:C.indigo);});
      H.paint(ctx,s,'tested','region',(q,hi)=>{
        if(!q)return;H.dot(ctx,335,365,125,hi?C.coral:C.tealDk);
        P.outline(ctx,Array.from({length:65},(_,i)=>[335+125*Math.cos(i*FLAT.TAU/64),365+125*Math.sin(i*FLAT.TAU/64)]));
      });
      H.paint(ctx,s,'claim','mark',(q,hi)=>{
        if(!q)return;ctx.beginPath();ctx.arc(335,365,r,0,FLAT.TAU);ctx.strokeStyle=hi?C.coral:C.amber;
        ctx.lineWidth=3+.5*Math.sin(s.t*2);ctx.setLineDash([10,8]);ctx.stroke();
      });
      H.text(ctx,s,'tested-label','Tested\nskill',335,351,{align:'center'});
      H.text(ctx,s,'claim-label','Confidence',335,mode==='overconfident'?530:208,{align:'center',color:C.amber});
      H.annotation(ctx,s,'caption','Unfamiliar tasks exist outside',335,610,{align:'center'});
    });
    H.card(ctx,s,'evidence',680,195,530,150,'Evidence:\npractice + feedback');
    (s.labels !== false && H.card(ctx,s,'next-step',680,415,530,150,mode==='overconfident'?'Claim exceeds evidence\nTest or seek help':'Check the boundary\nLearn and retest',{color:C.indigo}));
    H.note(ctx,s,'Heuristic: boundaries are uncertain and task-specific.\nConfidence alone does not establish competence.');
    return {mode};
  });
})();
