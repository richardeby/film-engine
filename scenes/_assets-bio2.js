/* BIO2 asset review, NOT a film. Render one still per frame 0..17.
   Every state is explicitly frozen; adjacent frames are separate review cards.
   No audio or narration. assets/bio22/showcase.json is the matching index. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const cards = [
    ['naturalSelection', { stage: 1, highlight: 'selection' }],
    ['naturalSelection', { stage: 3, highlight: 'inheritance' }],
    ['phylogeny', { mode: 'primates', highlight: 'ancestor' }],
    ['phylogeny', { mode: 'dinosaurs', highlight: 'birds' }],
    ['genetics', { mode: 'mono', highlight: 'recessive' }],
    ['genetics', { mode: 'di', highlight: 'both' }],
    ['cellDivision', { mode: 'compare', division: 1, highlight: 'meiosis' }],
    ['cellDivision', { mode: 'crossover', exchange: 1, highlight: 'exchange' }],
    ['foodWeb', { highlight: 'grass' }],
    ['energyPyramid', { efficiency: 0.1, highlight: '2' }],
    ['bacterium', { highlight: 'dna' }],
    ['virus', { envelope: true, genome: 'RNA', highlight: 'capsid' }],
    ['fungus', { kind: 'yeast', bud: 0.65, highlight: 'nucleus' }],
    ['fungus', { kind: 'hypha', highlight: 'septum' }],
    ['adaptiveImmune', { mode: 'response', response: 1, highlight: 'helper' }],
    ['adaptiveImmune', { mode: 'vaccine', response: 1, highlight: 'memoryB' }],
    ['antibioticResistance', { treatment: 1, highlight: 'selection' }],
    ['antibioticResistance', { treatment: 2, highlight: 'inheritance' }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: cards.length / 24,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(cards.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const card = cards[index], stillTime = 2.25;
      F.ground(ctx, 1280, 720, stillTime, { motes: { seed: 22, n: 34 } });
      EX[card[0]].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, labels: true, t: stillTime }, card[1]));
    },
    info() { return { kind: 'asset review; no film', frames: cards.length, pieces: cards.map((c) => c[0]) }; },
  };
})();


/* Three retained states of the chameleon skin transformation. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:21/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(20,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<18)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.bio2ChameleonColor.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-18],t:0,labels:true});
    },
    info(){return {...previous.info(),frames:21,pieces:[...previous.info().pieces,'bio2ChameleonColor']};}
  };
})();
