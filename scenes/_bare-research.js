/* Bare review: research. Frame list: assets/research/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"methodCycle":{"draw":2},"randomizedTrial":{"draw":2},"cohortStudy":{"draw":2},"caseControlStudy":{"draw":2},"crossSectionalStudy":{"draw":2},"caseReport":{"draw":2},"evidencePyramid":{"draw":2},"sampling":{"draw":2},"sampleUncertainty":{"draw":2},"distribution":{"draw":2},"confidenceIntervals":{"draw":2},"effectSignificance":{"draw":2},"pValue":{"draw":2},"confounding":{"draw":2},"scatterPlot":{"draw":2},"selectionBias":{"draw":2},"survivorshipBias":{"draw":2},"confirmationBias":{"draw":2},"publicationBias":{"draw":2},"peerReview":{"draw":2},"paperAnatomy":{"draw":2}},cache=new Map(),contexts=new WeakMap();
  const paints=new Set(['fillText','strokeText','fill','stroke','fillRect','strokeRect','drawImage','putImageData']);
  let pieceDepth=0,groundDepth=0;
  function sceneContext(ctx){
    if(!contexts.has(ctx))contexts.set(ctx,new Proxy(ctx,{
      get(target,key){const value=Reflect.get(target,key,target);if(typeof value!=='function')return value;
        return function(...args){if(paints.has(key)&&!pieceDepth&&!groundDepth)return;return Reflect.apply(value,target,args);};},
      set(target,key,value){return Reflect.set(target,key,value,target);}
    }));
    return contexts.get(ctx);
  }
  const bare=new Proxy(realWindow.EXPLAIN,{get(target,name){
    if(!Object.prototype.hasOwnProperty.call(slots,name))return target[name];
    if(!cache.has(name))cache.set(name,new Proxy(target[name],{get(api,method){
      if(!Object.prototype.hasOwnProperty.call(slots[name],method))return api[method];
      return function(...args){const i=slots[name][method];args[i]=Object.assign({},args[i],{labels:false});pieceDepth++;try{return Reflect.apply(api[method],api,args);}finally{pieceDepth--;}};
    }}));return cache.get(name);
  }});
  const flat=new Proxy(realWindow.FLAT,{get(target,key){if(key!=='ground')return target[key];
    return function(...args){groundDepth++;try{return Reflect.apply(target.ground,target,args);}finally{groundDepth--;}};
  }});
  const sceneWindow=new Proxy(realWindow,{get(target,key){return key==='EXPLAIN'?bare:key==='FLAT'?flat:target[key];},set(target,key,value){target[key]=value;return true;}});
  (function(window,EXPLAIN,FLAT){
/* Research asset review contact sheet, NOT a film. One still per frame.
   Frame labels match assets/research/showcase.json. All p=1, t fixed per frame;
   changing the order of frame requests cannot change the piece's state. */
(function () {
  'use strict';
  const F = FLAT, EX = EXPLAIN;
  const frames = [
    ['methodCycle', { highlight: 'test' }],
    ['randomizedTrial', { highlight: 'randomize' }],
    ['randomizedTrial', { mode: 'blinding', highlight: 'blind' }],
    ['cohortStudy', { highlight: 'follow' }],
    ['caseControlStudy', { highlight: 'lookBack' }],
    ['crossSectionalStudy', { highlight: 'snapshot' }],
    ['caseReport', { highlight: 'observation' }],
    ['evidencePyramid', { highlight: 'synthesis' }],
    ['sampling', { draw: 1, highlight: 'sample' }],
    ['sampling', { draw: 0.48, highlight: 'chance' }],
    ['sampleUncertainty', { highlight: { 2: 1 } }],
    ['distribution', { highlight: 'mean' }],
    ['confidenceIntervals', { highlight: 'miss' }],
    ['effectSignificance', { highlight: { 0: 1 } }],
    ['pValue', { z: 2, highlight: 'tails' }],
    ['confounding', { highlight: 'association' }],
    ['scatterPlot', { r: 0.8 }],
    ['scatterPlot', { r: -0.8 }],
    ['selectionBias', { highlight: 'selection' }],
    ['survivorshipBias', { mode: 'observed', highlight: 'returns' }],
    ['survivorshipBias', { mode: 'missing', highlight: 'inference' }],
    ['confirmationBias', { mode: 'selective', highlight: 'challenge' }],
    ['confirmationBias', { mode: 'balanced', highlight: 'review' }],
    ['publicationBias', { mode: 'all' }],
    ['publicationBias', { mode: 'selected', highlight: 'published' }],
    ['peerReview', { mode: 'journal', highlight: 'revise' }],
    ['peerReview', { mode: 'open', highlight: 'replicate' }],
    ['paperAnatomy', { highlight: 'methods' }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    // Metadata is also useful to non-browser checks; no file fetch at runtime.
    researchFrames: frames,
    draw(ctx, t, frame) {
      const k = Math.max(0, Math.min(frames.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const item = frames[k], at = 2.25 + k * 0.071;
      F.ground(ctx, 1280, 720, at, { motes: { n: 28, seed: 19 } });
      EX[item[0]].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: at, labels: true }, item[1]));
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
