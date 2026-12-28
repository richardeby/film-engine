/* Work psychology asset review: 16 independent stills, not a narrated film.
   Every asset is fully built and labelled. Fixed subject times; no frame history.
   Frame catalogue: assets/workpsych/showcase.json. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const frames=[
    ['workpsychJobDemands',{}],
    ['workpsychJobDemands',{highlight:['resources','buffer-link','buffer-label']}],
    ['workpsychBurnout',{}],
    ['workpsychBurnout',{highlight:'efficacy'}],
    ['workpsychSelfDetermination',{}],
    ['workpsychSelfDetermination',{highlight:'autonomy'}],
    ['workpsychGoals',{mode:'theory',highlight:'conditions'}],
    ['workpsychGoals',{mode:'smart',highlight:'assignable'}],
    ['workpsychFlow',{skill:.72,challenge:.75}],
    ['workpsychFlow',{skill:.8,challenge:.12}],
    ['workpsychPsychologicalSafety',{}],
    ['workpsychPsychologicalSafety',{parts:{'team/admit':{highlight:1}}}],
    ['workpsychSelection',{}],
    ['workpsychSelection',{highlight:'structured-interview'}],
    ['workpsychHerzberg',{}],
    ['workpsychHerzberg',{highlight:'motivators'}],
    ['workpsychRecencyBias',{p:1}],
    ['workpsychRecencyBias',{p:0}],
    ['workpsychRecencyBias',{p:.5}],
    ['workpsychImpostor',{p:1}],
    ['workpsychImpostor',{p:0}],
    ['workpsychImpostor',{p:.5}],
    ['workpsychSocialLoafing',{p:1}],
    ['workpsychSocialLoafing',{p:0}],
    ['workpsychSocialLoafing',{p:.5}],
    ['workpsychPygmalion',{p:1,labels:true}],
    ['workpsychPygmalion',{p:0,labels:true}],
    ['workpsychPygmalion',{p:.5,labels:true}],
    // Five large partial rows and the solid raised meter.
    ['workpsychMaslow',{p:1,labels:true}],
    ['workpsychMaslow',{p:0,labels:true}],
    ['workpsychMaslow',{p:.5,labels:true}],
    ['workpsychTeamStages',{p:1,labels:true}],
    ['workpsychTeamStages',{p:0,labels:true}],
    ['workpsychTeamStages',{p:.5,labels:true}],
    ['workpsychBadNews',{p:1,labels:true}],
    ['workpsychBadNews',{p:0,labels:true}],
    ['workpsychBadNews',{p:.5,labels:true}],
    ['workpsychGroupIdeas',{p:1,labels:true}],
    ['workpsychGroupIdeas',{p:0,labels:true}],
    ['workpsychGroupIdeas',{p:.5,labels:true}],
    ['workpsychInterruptions',{p:1,labels:true}],
    ['workpsychInterruptions',{p:0,labels:true}],
    ['workpsychInterruptions',{p:.5,labels:true}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,workpsychFrames:frames,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.length}),
    draw(ctx,t,frame){
      const k=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,frames.length-1));
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:41},pool:.25});
      EX[frames[k][0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:1.75,labels:true},frames[k][1]));
    }
  };
})();
