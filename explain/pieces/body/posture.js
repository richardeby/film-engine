/* EXPLAIN.bodyPosture.draw(ctx,V,{p,t,labels,highlight,alpha,
   mode:'compare'|'single',openness:0..1,parts,only,except}). openness defaults .5
   in single mode: 0 folds arms, 1 spreads arms. An illustration control only.
   Parts: arms-apart,arms-folded OR posture,alternatives; nested body, arms,
   hands and head features move independently. t animates highlight, not data.
   No openness -> trust, confidence, agreement or personality inference. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,F=window.FLAT,C=F.C,K=EX.kit;
  H.register('bodyPosture',(ctx,S)=>{
    const clock=S.p*16;
    S={...S,p:1,t:16};
    // The build clock drives one arm at a time: unfold, compare, then refold.
    const left=F.smooth(F.seg(clock,2,4.4))*(1-F.smooth(F.seg(clock,9,11.4)));
    const right=F.smooth(F.seg(clock,4.8,7.2))*(1-F.smooth(F.seg(clock,11.8,14.2)));
    H.header(ctx,S,'Posture and openness','Describe the visible position before interpreting it');
    if(S.mode==='single') {
      H.person(ctx,S,'posture',380,535,1.28,{openness:K.unit(S.openness,.5)});
      (S.labels !== false && H.card(ctx,S,'alternatives',760,205,455,325,'Possible influences\nComfort or cold\nHabit or task\nContext matters',C.tealDk));
    } else {
      [['arms-apart',330,1,'Arms apart'],['arms-folded',950,0,'Arms folded']].forEach(([id,x,open,label])=>{
        H.group(ctx,S,id,'group',T=>{
          H.person(ctx,T,'person',x,525,1.28,{openness:open,
            opennessLeft:open===0?left:open,opennessRight:open===0?right:open});
          // Caption names only a settled pose. During the physical change it says Posture.
          const phases=[[0,1.6,'Arms folded'],[1.6,7.4,'Posture'],[7.4,8.6,'Arms apart'],[8.6,14.4,'Posture'],[14.4,16.5,'Arms folded']];
          const phase=phases.find(([a,b])=>clock>=a&&clock<b)||phases[4];
          const opacity=open===1?1:Math.min(phase[0]===0?1:F.smooth(F.seg(clock,phase[0],phase[0]+.2)),phase[1]>16?1:1-F.smooth(F.seg(clock,phase[1]-.2,phase[1])));
          ctx.save();ctx.globalAlpha*=opacity;
          H.text(ctx,T,'caption',open===1?label:phase[2],x,568,{align:'center'});
          ctx.restore();
        });
      });
      for(const [start,end,side,from,to] of [[2,4.4,-1,0,1],[4.8,7.2,1,0,1],[9,11.4,-1,1,0],[11.8,14.2,1,1,0]]){
        EX.motion.mover(ctx,clock,{start,end,position:sample=>{
          const q=F.lerp(from,to,F.smooth(F.seg(sample,start,end)));
          return [950+1.28*F.lerp(-side*24,side*109,q),525+1.28*F.lerp(-132,-110,q)];
        }});
      }
      EX.motion.arrival(ctx,F.seg(clock,14.4,15.4),{x:950,y:356,r:75});
    }
    H.footer(ctx,S,'Neither posture alone establishes attitude or intent.');
  });
})();
