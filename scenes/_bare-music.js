/* Bare review C: same frame list as assets/music/showcase.json. All piece calls force labels:false. */
/* Music assets: review stills only, not a film. Exact frames in assets/music/showcase.json.
   Fixed state/time per frame, no narration, audio, browser fetch, or simulation history. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const cards=[
    ['musicPitch',{t:1.1}],
    ['musicKeyboard',{active:['C4','E4','G4'],t:.5}],
    ['musicScales',{tonic:'C',mode:'major',degree:4,t:.5}],
    ['musicScales',{tonic:'A',mode:'natural-minor',degree:6,t:.5}],
    ['musicIntervals',{interval:'M3',t:.5}],
    ['musicIntervals',{interval:'d5',t:.5}],
    ['musicTriads',{quality:'minor',t:.5}],
    ['musicCircle',{key:'D',t:.5}],
    ['musicCircle',{key:'Eb',t:.5}],
    ['musicRhythm',{mode:'values'}],
    ['musicRhythm',{meter:'6/8',bpm:60,t:1.15}],
    ['musicCadences',{kind:'authentic',u:1}],
    ['musicCadences',{kind:'deceptive',u:1}],
    ['musicTemperament',{n:1,t:.5}],
    ['musicTemperament',{n:12,t:.5}],
    ['musicHarmonics',{mode:'spectrum',fundamental:110,t:.5}],
    ['musicHarmonics',{mode:'string',fundamental:110,t:0}]
  ];
  window.SCENE={explain:true,fps:24,duration:cards.length/24,cards,
    info:()=>({kind:'music asset review stills',visualReview:'pending',frames:cards.length}),
    draw(ctx,t,frame){const i=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,cards.length-1)),[name,o]=cards[i];
      F.ground(ctx,1280,720,1.25,{motes:{n:24,seed:81,alpha:.5}});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,labels:false,...o}, {labels:false}));F.vignette(ctx,1280,720,.18);
    }
  };
})();
