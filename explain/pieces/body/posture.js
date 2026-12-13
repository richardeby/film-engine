/* EXPLAIN.bodyPosture.draw(ctx,V,{p,t,labels,highlight,alpha,
   mode:'compare'|'single',openness:0..1,parts,only,except}). openness defaults .5
   in single mode: 0 folds arms, 1 spreads arms. An illustration control only.
   Parts: arms-apart,arms-folded OR posture,alternatives; nested body, arms,
   hands and head features move independently. t animates highlight, not data.
   No openness -> trust, confidence, agreement or personality inference. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,C=window.FLAT.C,K=EX.kit;
  H.register('bodyPosture',(ctx,S)=>{
    H.header(ctx,S,'Posture and openness','Describe the visible position before interpreting it');
    if(S.mode==='single') {
      H.person(ctx,S,'posture',380,535,1.28,{openness:K.unit(S.openness,.5)});
      (S.labels !== false && H.card(ctx,S,'alternatives',760,205,455,325,'Possible influences\nComfort or cold\nHabit or task\nContext matters',C.tealDk));
    } else {
      [['arms-apart',330,1,'Arms apart'],['arms-folded',950,0,'Arms folded']].forEach(([id,x,open,label])=>{
        H.group(ctx,S,id,'group',T=>{
          H.person(ctx,T,'person',x,525,1.28,{openness:open});
          H.text(ctx,T,'caption',label,x,568,{align:'center'});
        });
      });
    }
    H.footer(ctx,S,'Neither posture alone establishes attitude or intent.');
  });
})();
