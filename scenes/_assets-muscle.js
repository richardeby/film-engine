/* Muscle asset review, not a film. Render individual frames 0..15.
   Every frame uses p=1 and a fixed demonstration time. Frame names and options
   are also exposed as SCENE.review for offline manifest verification.
   Coordinates 1280x720; the caller can reuse any piece with a different V. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const review = [
    { piece: 'muscleHierarchy', label: 'Muscle → fascicle → fibre → myofibril → sarcomere: nested overview', options: { mode: 'overview', highlight: 'fibre', t: 1.4 } },
    { piece: 'muscleHierarchy', label: 'Sarcomere zoom endpoint: shortened spacing, fixed-length actin and myosin', options: { mode: 'zoom', level: 4, shorten: 1, highlight: 'z', t: 1.4 } },
    { piece: 'fibreTypes', label: 'Type I, IIa and IIx: relative shortening speed and fatigue resistance', options: { view: 'properties', shorten: 0, t: 1.4 } },
    { piece: 'fibreTypes', label: 'Fibre types: relative metabolic traits with schematic mitochondria', options: { view: 'metabolism', shorten: 0, highlight: 'IIa', t: 1.4 } },
    { piece: 'motorUnits', label: 'Low neural drive: the smaller example motor unit is recruited first', options: { drive: 0.3, highlight: 'small', t: 0.6 } },
    { piece: 'motorUnits', label: 'Higher neural drive: larger units join while the smaller units remain active', options: { drive: 1, highlight: 'large', t: 0.6 } },
    { piece: 'neuromuscularJunction', label: 'Junction sequence: acetylcholine released, muscle action potential entering T-tubule', options: { phase: 1.85, highlight: 'ap', t: 1.4 } },
    { piece: 'neuromuscularJunction', label: 'Junction sequence: SR calcium released, sarcomere shortened', options: { phase: 4, highlight: 'contraction', t: 1.4 } },
    { piece: 'energySystems', label: 'All energy systems overlap: early phosphocreatine emphasis at 10 seconds', options: { seconds: 10, highlight: 'pcr', t: 1.4 } },
    { piece: 'energySystems', label: 'All energy systems overlap: oxidative emphasis at two minutes, no hard cutoff', options: { seconds: 120, highlight: 'oxidative', t: 1.4 } },
    { piece: 'hypertrophy', label: 'Mechanical tension and illustrative muscle protein synthesis versus breakdown across a day', options: { view: 'balance', hour: 13.5, tension: 0.8, highlight: 'synthesis', t: 1.4 } },
    { piece: 'hypertrophy', label: 'Satellite cell activation, division and possible fusion into an existing muscle fibre', options: { view: 'cells', fusion: 1, highlight: 'nuclei', t: 1.4 } },
    { piece: 'proteinSynthesis', label: 'Protein-rich meal: illustrative MPS response and qualified 20–40 g study range', options: { view: 'response', hours: 2, highlight: 'mps', t: 1.4 } },
    { piece: 'proteinSynthesis', label: 'Protein across meals contributes to the daily total; no prescribed meal schedule', options: { view: 'daily', highlight: 'daily', t: 1.4 } },
    { piece: 'sorenessAdaptation', label: 'DOMS: typical onset, peak window and easing over several days', options: { repeated: false, hours: 48, highlight: 'first', t: 1.4 } },
    { piece: 'sorenessAdaptation', label: 'Repeated-bout effect: two schematic responses aligned to each bout onset', options: { repeated: true, hours: 48, highlight: 'repeat', t: 1.4 } }
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: review.length / 24, review,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(review.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const entry = review[index], options = Object.assign({ p: 1, labels: true }, entry.options);
      F.ground(ctx, 1280, 720, options.t, { motes: { n: 35, seed: 712 } });
      EX[entry.piece].draw(ctx, { ox: 0, oy: 0, s: 1 }, options);
    }
  };
})();

/* Three states of the smooth-muscle goosebumps mechanism. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:19/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(18,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<16)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.muscleGoosebumps.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-16],t:0,labels:true});
    },
    info(){const info=typeof previous.info==='function'?previous.info():{};
      return {...info,pieces:[...(info.pieces||[]),'muscleGoosebumps']};}
  };
})();


/* Three states of one fingertip's inward skin folds. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:22/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(21,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<19)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.muscleFingerWrinkle.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-19],t:0,labels:true});
    },
    info(){const info=typeof previous.info==='function'?previous.info():{};
      return {...info,pieces:[...(info.pieces||[]),'muscleFingerWrinkle']};}
  };
})();
