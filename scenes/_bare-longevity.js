/* Bare review: same frame list as assets/longevity/showcase.json. */
/* Longevity review stills ONLY, not a film. Sixteen fixed, fully built states.
   Labels correspond exactly to assets/longevity/showcase.json. No narration,
   audio, network, browser dependencies, frame history or state updates. */
(function(){
  'use strict';
  const frames=[
    ['longevityHealthspan',{},'Lifespan and healthspan: definition'],
    ['longevityHealthspan',{mode:'compare',highlight:'comparison'},'Healthspan: equal lifespan, later poor health (illustration)'],
    ['longevityHallmarks',{page:0,highlight:'disabled-macroautophagy'},'Hallmarks 2023: 1–6'],
    ['longevityHallmarks',{page:1,highlight:'chronic-inflammation'},'Hallmarks 2023: 7–12'],
    ['longevityEvidence',{},'Evidence: animal findings and human endpoints'],
    ['longevityEvidence',{mode:'pyramid',highlight:'trial'},'Evidence: linked research pyramid'],
    ['longevityExercise',{highlight:'association'},'Exercise: qualitative cohort association'],
    ['longevityRestriction',{},'Caloric restriction: animals versus humans'],
    ['longevityRestriction',{mode:'calerie',highlight:'achieved'},'CALERIE: prescribed versus achieved restriction'],
    ['longevitySleep',{highlight:'regularity'},'Sleep: dimensions and types of evidence'],
    ['longevityCandidates',{highlight:'rapamycin'},'Drug candidates: dated human evidence'],
    ['longevityCandidates',{mode:'tame',highlight:'status'},'TAME: designed, awaiting full funding (2024 reports)'],
    ['longevityClocks',{highlight:'methylation'},'Epigenetic clocks: biomarker and limits'],
    ['longevityExpectancy',{highlight:'year-2019'},'US life expectancy: selected years 1900–2019'],
    ['longevityExpectancy',{mode:'recent',highlight:'year-2021'},'US life expectancy: 2019–2022, expanded vertical scale'],
    ['longevityBlueZones',{highlight:'validation'},'Blue zones: contested claims and validation']
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,longevityFrames:frames,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.map((r,frame)=>({frame,label:r[2]}))}),
    draw(ctx,t,frame){
      const k=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0)));
      const [name,o]=frames[k];
      FLAT.ground(ctx,1280,720,2.4,{motes:{n:28,seed:83},pool:.35});
      EXPLAIN[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,t:2.4,labels:true,...o}, { labels: false }));
    }
  };
})();
