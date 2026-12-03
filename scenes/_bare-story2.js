/* Bare review: same frame list as assets/story2/showcase.json. */
/* Story 2 review page, frames 0-15. Each is an independent still, NOT a film.
   Manifest supplies the pieces; assets/story2/showcase.json describes each frame.
   Fixed p=1 and explicit local t make random frame access deterministic. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const frames=[
    ['genreMap',{highlight:'mystery'}],
    ['genreMap',{highlight:['mystery','scienceFiction'],links:[['mystery','scienceFiction']],note:'A hybrid can combine promises: a science-fiction mystery.'}],
    ['screenplayFormat',{focus:'setup',highlight:['heading','action','character']}],
    ['screenplayFormat',{focus:'speech',highlight:['parenthetical','dialogue','transition']}],
    ['proseDialogue',{mode:'tag',highlight:['quotation','punctuation','tag']}],
    ['proseDialogue',{mode:'beat',highlight:['punctuation','beat']}],
    ['narrativeDistance',{mode:'distance',highlight:'close'}],
    ['narrativeDistance',{mode:'tense',highlight:['past','present']}],
    ['mysteryStructure',{reveal:0,highlight:['wax','candle','mud']}],
    ['mysteryStructure',{reveal:1,highlight:['wax','candle']}],
    ['plotWeave',{playhead:0.28,highlight:'B'}],
    ['plotWeave',{playhead:1,highlight:['A','B','C']}],
    ['pacing',{mode:'duration',highlight:['summary','scene']}],
    ['pacing',{mode:'tension',highlight:['shortHigh','longHigh']}],
    ['revisionPasses',{active:'structure',progress:0.45}],
    ['revisionPasses',{active:'scene',progress:0.68,loop:1}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const index=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0)));
      const [name,options]=frames[index],localT=2.4+index*0.17;
      F.ground(ctx,1280,720,localT,{motes:{n:35,seed:73}});
      EX[name].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:localT,labels:true},options), { labels: false }));
    }
  };
})();
