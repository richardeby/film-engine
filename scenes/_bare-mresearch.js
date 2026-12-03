/* Bare review: same frame list as assets/mresearch/showcase.json. */
/* Market-research review stills, not a film. One asset/state per frame.
   Paired JSON: assets/mresearch/showcase.json. Fixed clocks; no narration. */
(function(){'use strict';const E=EXPLAIN,F=FLAT;
 const frames=[
  ['mresearchProcess',{highlight:'decide'}],
  ['mresearchSources',{highlight:'secondary'}],
  ['mresearchSurvey',{example:'leading',highlight:'better'}],
  ['mresearchSurvey',{example:'double',highlight:'biased'}],
  ['mresearchSampling',{respondents:8}],
  ['mresearchSampling',{respondents:12,highlight:'selection'}],
  ['mresearchQualitative',{highlight:'interview'}],
  ['mresearchSegmentation',{mode:'segments'}],
  ['mresearchSegmentation',{mode:'persona',highlight:'persona'}],
  ['mresearchSizing',{parts:{'tam/sam/som':{highlight:1}}}],
  ['mresearchCompetitors',{highlight:'offline'}],
  ['mresearchABTest',{mode:'results',highlight:'difference'}],
  ['mresearchABTest',{mode:'plan',highlight:'plan'}],
  ['mresearchNPS',{highlight:'score'}],
  ['mresearchNPS',{counts:[0,0,0,0,0,0,0,20,20,0,0],highlight:'passives'}]
 ];
 window.SCENE={explain:true,fps:24,duration:frames.length/24,mresearchFrames:frames,
  info:()=>({kind:'asset review stills',visualReview:'pending'}),
  draw(ctx,t,frame){const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),shot=frames[i];
   F.ground(ctx,1280,720,2.4,{motes:{n:24,seed:63,alpha:.4}});
   E[shot[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,t:2.4,labels:true,...shot[1]}, { labels: false }));
  }
 };
})();
