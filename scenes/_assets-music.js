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
      EX[name].draw(ctx,{ox:0,oy:0,s:1},{p:1,labels:true,...o});F.vignette(ctx,1280,720,.18);
    }
  };
})();

/* Three seven-note window states: finished, opening and second slide landing. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:20/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(19,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<17)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.musicFifthsWindow.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-17],t:0,labels:true});
    },
    info(){const info=previous.info();return {...info,frames:20,pieces:[...(info.pieces||[]),'musicFifthsWindow']};}
  };
})();
