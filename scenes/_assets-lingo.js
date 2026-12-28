/* Lingo asset review: 16 independent stills, one asset/moment per frame.
   Not a film. No narration, timeline, audio, network, or state carried between frames.
   The catalogue in assets/lingo/showcase.json has matching frame numbers and labels. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const shots = [
    { piece: 'languageFamilies', options: { highlight: 'indoEuropean' } },
    { piece: 'languageFamilies', options: { mode: 'indoEuropean', highlight: 'germanic' } },
    { piece: 'writingSystems', options: { page: 0, highlight: 'abugida' } },
    { piece: 'writingSystems', options: { page: 1, highlight: 'logographic' } },
    { piece: 'buildingWords', options: { highlight: 'root', join: 1 } },
    { piece: 'buildingWords', options: { mode: 'processes', highlight: 'inflection', join: 1 } },
    { piece: 'sounds', options: { highlight: ['i', 'u', 'a'] } },
    { piece: 'sounds', options: { mode: 'consonants', highlight: 'stop:alveolar' } },
    { piece: 'wordOrder', options: { highlight: 'SOV' } },
    { piece: 'wordOrder', options: { mode: 'roles', from: 'SVO', move: 1 } },
    { piece: 'memory', options: { highlight: 'curve' } },
    { piece: 'memory', options: { mode: 'spacing', day: 7, highlight: 'review:3' } },
    { piece: 'inputPractice', options: { highlight: 'input', phase: 0.15 } },
    { piece: 'inputPractice', options: { highlight: 'feedback', phase: 0.82 } },
    { piece: 'cognates', options: { highlight: 'de' } },
    { piece: 'cognates', options: { mode: 'falseFriends', highlight: 'gift' } },
    { piece: 'greatVowelShift', options: { p: 1 } },
    { piece: 'greatVowelShift', options: { p: 0 } },
    { piece: 'greatVowelShift', options: { p: 0.5 } },
    { piece: 'lingoAlphabetOrigin', options: { p: 1 } },
    { piece: 'lingoAlphabetOrigin', options: { p: 0 } },
    { piece: 'lingoAlphabetOrigin', options: { p: 0.5 } },
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: shots.length / 24,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(shots.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const shot = shots[i], stillTime = 2.4;
      F.ground(ctx, 1280, 720, stillTime, { motes: { n: 38, seed: 41 } });
      EX[shot.piece].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: stillTime, labels: true }, shot.options));
      F.vignette(ctx, 1280, 720, 0.22);
    },
    info() { return { kind: 'asset-review', frames: shots.length }; },
  };
})();


/* Three Morse timing states: finished, opening and longer silence. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:25/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(24,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<22)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.lingoMorseCode.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-22],t:0,labels:true});
    },
    info(){return {...previous.info(),frames:25};}
  };
})();

/* The two words, the finger at rest and the first six places. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:28/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(27,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<25)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.lingoBraille.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-25],t:0,labels:true});
    },
    info(){return {...previous.info(),frames:28};}
  };
})();
