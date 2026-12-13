/* EXPLAIN.longevityExercise.draw(ctx,V,{p,t,alpha,labels,highlight,reveal:1}).
   Qualitative schematic of cohort associations, NOT a fitted curve or dose
   prescription. reveal 0..1 draws the curve left-to-right; coordinates stay
   fixed at every t. Parts: axes, association, cohort-limit, trial-context. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C,K=window.EXPLAIN.kit;
  H.register('longevityExercise',(ctx,S)=>{
    H.header(ctx,S,'Physical activity and mortality','Evidence: cohort meta-analyses | observational');
    H.group(ctx,'axes','axis',()=>{
      H.mark(ctx,S,'lines','axis',()=>H.line(ctx,[[140,175],[140,395],[1170,395]],C.blueLt));
      H.text(ctx,S,'higher','Higher',151,185,{color:C.textDim});
      H.text(ctx,S,'lower','Lower',151,375,{color:C.textDim});
      H.text(ctx,S,'y-label','Observed mortality',408,180,{color:C.textDim});
      H.text(ctx,S,'x-label','Less activity',140,441);
      H.text(ctx,S,'more-label','More activity',1170,441,{align:'right'});
    });
    H.group(ctx,'association','region',()=>{
      H.mark(ctx,S,'curve','edge',(q,hot)=>{
        const points=[[270,216],[410,285],[570,326],[750,350],[930,361],[1150,365]];
        const path=FLAT.poly(points),u=K.unit(S.reveal);
        H.line(ctx,FLAT.sub(path,0,u),hot?C.coral:C.tealLt,7);
      },'association');
      H.annotation(ctx,S,'schematic','Schematic: no numeric risk scale',580,233,{color:C.amberCore});
    });
    (S.labels !== false && H.panel(ctx,S,'cohort-limit',48,479,566,127,'Cohorts','Confounding can remain.',null,C.tealDk));
    (S.labels !== false && H.panel(ctx,S,'trial-context',644,479,588,127,'Exercise trials','Fitness and function gains.',null,C.indigo));
    H.footer(ctx,S,'Lower mortality is associated with greater activity.\nThis drawing predicts neither personal risk nor years gained.');
  });
})();
