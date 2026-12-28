/* Models asset review, 20 independent stills; NOT a film. No audio.
   Each frame freezes t and semantic state. assets/models/showcase.json mirrors it. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const frames=[
    ['modelsFirstPrinciples',{split:0}],['modelsFirstPrinciples',{split:1,highlight:'check'}],
    ['modelsInversion',{mode:'causes'}],['modelsInversion',{mode:'safeguards',highlight:'safeguards'}],
    ['modelsSecondOrder',{depth:1}],['modelsSecondOrder',{depth:2,highlight:'later'}],
    ['modelsOpportunityCost',{choice:'read'}],['modelsOpportunityCost',{choice:'walk',highlight:'cost'}],
    ['modelsMapTerritory',{mode:'outdated'}],['modelsMapTerritory',{mode:'updated',highlight:'map/bridge'}],
    ['modelsCompetence',{mode:'calibrated'}],['modelsCompetence',{mode:'overconfident',highlight:'domain/claim'}],
    ['modelsBayes',{population:'rare',highlight:['faulty/flagged','sound/flagged']}],
    ['modelsBayes',{population:'common',highlight:'posterior'}],
    ['modelsMarginSafety',{extra:20}],['modelsMarginSafety',{extra:40,highlight:'actual/overflow'}],
    ['modelsIncentives',{mode:'count'}],['modelsIncentives',{mode:'quality',highlight:'review'}],
    ['modelsRazors',{evidence:false}],['modelsRazors',{evidence:true,highlight:['occam/decision','hanlon/decision']}],
    ['modelsPeterPrinciple',{p:1}],
    ['modelsPeterPrinciple',{p:0}],
    ['modelsPeterPrinciple',{p:.5}],
    ['modelsDunningKruger',{p:1}],
    ['modelsDunningKruger',{p:0}],
    ['modelsDunningKruger',{p:.5}],
    ['modelsSunkCost',{p:1,labels:true}],
    ['modelsSunkCost',{p:0,labels:true}],
    ['modelsSunkCost',{p:.5,labels:true}],
    ['modelsAttributionError',{p:1,labels:true}], // Landed means and upper references.
    ['modelsAttributionError',{p:0,labels:true}], // Large readers; dim exam-card stamps.
    ['modelsAttributionError',{p:.5,labels:true}], // Landing reveals fixed means; bracket starts.
    ['modelsPlanningFallacy',{p:1,labels:true}],
    ['modelsPlanningFallacy',{p:0,labels:true}],
    ['modelsPlanningFallacy',{p:.5,labels:true}],
    ['modelsCurseKnowledge',{p:1,labels:true}],
    ['modelsCurseKnowledge',{p:0,labels:true}],
    ['modelsCurseKnowledge',{p:.5,labels:true}],
    ['modelsSpotlight',{p:1,labels:true}],
    ['modelsSpotlight',{p:0,labels:true}],
    ['modelsSpotlight',{p:.5,labels:true}],
    ['modelsStroop',{p:1,labels:true}],
    ['modelsStroop',{p:0,labels:true}],
    ['modelsStroop',{p:.5,labels:true}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,modelsFrames:frames,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.length}),
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0)));
      F.ground(ctx,1280,720,2.25,{motes:{n:20,seed:53,alpha:.5}});
      EX[frames[i][0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2.25,labels:true},frames[i][1]));
    }
  };
})();
