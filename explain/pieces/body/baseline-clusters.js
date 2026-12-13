/* EXPLAIN.bodyBaseline.draw(ctx,V,{p,t,labels,highlight,alpha,
   mode:'change'|'clusters',change:0..1,parts,only,except}). change defaults to 1;
   it blends an illustrative pose, not a measured psychological score.
   Parts: usual,change,context OR person,cue-gaze,cue-arms,cue-posture,context;
   their figure/features and card labels are children. t affects emphasis only.
   Baselines/clusters organize observations; they are NOT validated lie tests. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,C=window.FLAT.C,K=EX.kit;
  H.register('bodyBaseline',(ctx,S)=>{
    H.header(ctx,S,'Baseline and clusters','Compare within a person; consider the situation');
    if(S.mode==='clusters') {
      H.person(ctx,S,'person',260,520,1.12,{openness:.2,gaze:-1});
      [['cue-gaze',180,'Gaze shifted'],['cue-arms',300,'Arms moved'],['cue-posture',420,'Posture changed']].forEach(([id,y,text])=>{
        (S.labels !== false && H.card(ctx,S,id,515,y,355,88,text));
      });
      (S.labels !== false && H.card(ctx,S,'context',918,245,305,240,'Cold?\nTask demand?\nAsk them.\nDo not guess.',C.tealDk));
      H.footer(ctx,S,'Several cues can share one cause; a cluster is not proof.');
    } else {
      [['usual',255,.55,'Usual pattern'],['change',655,.55-.5*K.unit(S.change),'Change noticed']].forEach(([id,x,open,text])=>{
        H.group(ctx,S,id,'group',T=>{
          H.text(ctx,T,'caption',text,x,192,{align:'center'});
          H.person(ctx,T,'person',x,518,1.04,{openness:open});
          H.annotation(ctx,T,'identity','Same person',x,561,{align:'center',color:C.textDim});
        });
      });
      H.arrow(ctx,S,'compare',[[390,300],[510,300]]);
      (S.labels !== false && H.card(ctx,S,'context',902,226,320,282,'What changed?\nSituation?\nComfort?\nCheck with them.',C.tealDk));
      H.footer(ctx,S,'A baseline is context-specific, not a fixed personality.');
    }
  });
})();
