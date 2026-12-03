/* Bare review: same frame list as assets/dreams/showcase.json. */
/* Dreams review stills. One or two authored moments per reusable asset.
   15 frames at 24 fps, NOT a film; no narration/audio. JSON mirrors metadata.
   Render review pending. Titles and teaching labels >=36 px at identity view. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit;
  const pages=[
    {piece:'dreamsHypnogram',label:'Sleep cycles / more deep sleep early',o:{minutes:35,highlight:'N3'}},
    {piece:'dreamsHypnogram',label:'Sleep cycles / more REM late',o:{minutes:435,highlight:'REM'}},
    {piece:'dreamsREM',label:'REM sleep and dreaming / eye movement',o:{t:.12}},
    {piece:'dreamsREM',label:'REM sleep and dreaming / low muscle tone',o:{t:.38,highlight:'muscle'}},
    {piece:'dreamsLucidity',label:'A dream / without recognizing it',o:{awareness:0}},
    {piece:'dreamsLucidity',label:'A lucid dream / awareness within the dream',o:{awareness:1,highlight:'awareness'}},
    {piece:'dreamsLabEvidence',label:'Lab evidence / pre-agreed eye signals',o:{mode:'signals'}},
    {piece:'dreamsLabEvidence',label:'Lab evidence / two-way communication',o:{mode:'communication',u:.72}},
    {piece:'dreamsPrevalence',label:'How common? / at least once',o:{frequency:'ever'}},
    {piece:'dreamsPrevalence',label:'How common? / at least monthly',o:{frequency:'monthly'}},
    {piece:'dreamsTechniques',label:'Techniques / evidence status',o:{}},
    {piece:'dreamsTechniques',label:'Techniques / MILD in context',o:{highlight:'mild'}},
    {piece:'dreamsParalysis',label:'Sleep paralysis / awareness and REM atonia',o:{u:.5,highlight:'overlap'}},
    {piece:'dreamsParalysis',label:'Sleep paralysis / movement returns',o:{u:.85,highlight:'awareness'}},
    {piece:'dreamsSleepPriority',label:'Caution / protect sleep',o:{interruptions:3}}
  ];
  window.SCENE={explain:true,fps:24,duration:pages.length/24,
    dreamsFrames:pages.map((d,frame)=>({frame,label:d.label,piece:d.piece,options:d.o})),
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:pages.length}),
    draw(ctx,t,frame){
      const k=Math.floor(F.clamp(H.num(frame),0,pages.length-1)),page=pages[k];
      F.ground(ctx,1280,720,1.75,{motes:{n:20,seed:48},pool:.28});
      EX[page.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:1.75,labels:true},page.o), { labels: false }));
    }
  };
})();
