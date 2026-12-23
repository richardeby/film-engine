/* Economics assets: one reusable piece per frame; still-review page, NOT a
   narrated film. Frames and descriptions match assets/econ/showcase.json.
   Fixed per-frame t values expose key moments without relying on playback. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const frames = [
    ['supplyDemand', { mode: 'shift', highlight: 'demand' }],
    ['supplyDemand', { mode: 'imbalance', highlight: 'equilibrium' }],
    ['elasticity', { u: 1, highlight: ['elastic', 'inelastic'] }],
    ['inflation', { mode: 'basket', highlight: 'basket' }],
    ['inflation', { mode: 'values', highlight: 'real' }],
    ['monetaryPolicy', { shock: 1, highlight: 'inflation' }],
    ['monetaryPolicy', { shock: -1, highlight: 'spending' }],
    ['gdp', { highlight: 'M' }],
    ['circularFlow', { highlight: 'income' }],
    ['econCompoundInterest', { u: 0.5, highlight: 'compound' }],
    ['econCompoundInterest', { u: 1, highlight: 'compound' }],
    ['opportunityCost', { choice: 0, highlight: 'forgone' }],
    ['opportunityCost', { choice: 1, highlight: 'forgone' }],
    ['comparativeAdvantage', { mode: 'costs', highlight: 'A' }],
    ['comparativeAdvantage', { mode: 'trade', highlight: 'trade' }],
    ['marketStructures', { highlight: 'oligopoly' }],
    ['businessCycle', { u: 0.5, highlight: 'recession' }],
    ['businessCycle', { u: 0.78, highlight: 'trough' }]
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    draw(ctx, t, frame) {
      const f = Math.max(0, Math.min(frames.length - 1, Math.floor(frame)));
      const entry = frames[f], moment = 2.4 + f * 0.17;
      F.ground(ctx, 1280, 720, moment, { motes: { n: 34, seed: 71 }, pool: 0.35 });
      EX[entry[0]].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: moment, labels: true, u: 1 }, entry[1]));
      F.vignette(ctx, 1280, 720, 0.25);
    }
  };
})();


/* Three equal-condition pipe states: finished, opening and shared material. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:21/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(20,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<18)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.econScalePipes.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-18],t:0,labels:true});
    },
    info(){const prior=typeof previous.info==='function'?previous.info():{};
      return {...prior,pieces:[...(prior.pieces||[]),'econScalePipes']};}
  };
})();
