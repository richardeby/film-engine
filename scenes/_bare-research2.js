/* Bare review: same frame list as assets/research2/showcase.json. */
/* Research practices review stills, NOT a film. One intentional state per frame.
   assets/research2/showcase.json matches frames. Pure, fixed t, no fetch/audio. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const frames=[
    ['research2LiteratureSearch',{step:1,highlight:'concept-sleep'}],
    ['research2LiteratureSearch',{step:3,highlight:'operator-and'}],
    ['research2ReadingPasses',{pass:1,highlight:'pass-1'}],
    ['research2ReadingPasses',{pass:3,highlight:'pass-3'}],
    ['research2LinkedNotes',{focus:'source',highlight:'link-source-claim'}],
    ['research2CitationManagement',{format:'author-date',highlight:'record'}],
    ['research2CitationManagement',{format:'numeric',highlight:'reference'}],
    ['research2Preregistration',{state:'registered',highlight:'registration'}],
    ['research2Preregistration',{state:'amended',highlight:'amendment'}],
    ['research2Reproducibility',{stage:'package',highlight:'snapshot'}],
    ['research2Reproducibility',{stage:'rerun',highlight:'link-result'}],
    ['research2ReplicationCrisis',{emphasis:'replication'}],
    ['research2ReplicationCrisis',{emphasis:'original'}],
    ['research2ForkingPaths',{mode:'selective',highlight:'analysis-a2'}],
    ['research2ForkingPaths',{mode:'transparent',highlight:'report'}],
    ['research2PrismaFlow',{highlight:'included'}],
    ['research2ForestPlot',{highlight:'pooled'}],
    ['research2ForestPlot',{highlight:'study-b'}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,research2Frames:frames,
    info:()=>({kind:'review stills',visualReview:'pending',frames:frames.length}),
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),[name,o]=frames[i];
      F.ground(ctx,1280,720,2.25,{motes:{n:24,seed:23},pool:.3});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:2.25,labels:true},o), { labels: false }));
    }
  };
})();
