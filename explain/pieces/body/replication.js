/* EXPLAIN.bodyReplication.draw(ctx,V,{p,t,labels,highlight,alpha,
   mode:'hormones'|'outcomes',parts,only,except}). Power-posing example: 2010
   hormone findings vs Ranehill et al. 2015 non-replication; no numerical effect
   sizes invented. Outcomes mode separates self-report from hormone results.
   Parts: original,replication OR felt-power,hormones; row-level labels/status.
   t animates highlight only. Does not claim all posture effects were disproved. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,C=window.FLAT.C;
  H.register('bodyReplication',(ctx,S)=>{
    H.header(ctx,S,'Power posing: separate the claims','Carney et al. (2010); Ranehill et al. (2015)');
    if(S.mode==='outcomes') {
      H.group(ctx,S,'felt-power','group',T=>{
        H.person(ctx,T,'pose',325,437,.8,{openness:1});
        H.text(ctx,T,'heading','Feeling powerful',325,185,{align:'center',size:40});
        (S.labels !== false && H.card(ctx,T,'result',60,466,530,102,'Self-report effect retained\nin the 2015 study',C.tealDk));
      });
      H.group(ctx,S,'hormones','group',T=>{
        H.person(ctx,T,'pose',955,437,.8,{openness:1});
        H.text(ctx,T,'heading','Hormone changes',955,185,{align:'center',size:40});
        (S.labels !== false && H.card(ctx,T,'result',690,466,530,102,'Not replicated\nin the 2015 study',C.indigo));
      });
      H.footer(ctx,S,'Self-reported feelings and hormone measures are distinct.');
    } else {
      [['original',60,'2010: reported',C.tealDk],['replication',690,'2015: replication',C.indigo]].forEach(([id,x,title,color])=>H.group(ctx,S,id,'card',T=>{
        H.paint(ctx,T,'panel','region',U=>{H.box(ctx,x,172,530,395,H.color(U,color));});
        H.text(ctx,T,'heading',title,x+265,224,{align:'center',size:40});
        if(id==='original') {
          H.text(ctx,T,'testosterone','Testosterone ↑',x+265,326,{align:'center'});
          H.text(ctx,T,'cortisol','Cortisol ↓',x+265,396,{align:'center'});
          H.annotation(ctx,T,'scope','After expansive poses',x+265,511,{align:'center',color:C.textDim});
        } else {
          H.text(ctx,T,'result','Hormone effects\nnot replicated',x+265,326,{align:'center',color:C.amberCore});
          H.annotation(ctx,T,'scope','Larger sample;\ndesign differences',x+265,468,{align:'center',color:C.textDim});
        }
      }));
      H.footer(ctx,S,'This result does not refute every possible posture effect.');
    }
  });
})();
