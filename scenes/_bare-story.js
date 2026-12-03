/* Bare review: story. Frame list: assets/story/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"freytag":{"draw":2},"threeAct":{"draw":2},"heroJourney":{"draw":2},"kishotenketsu":{"draw":2},"tensionCurve":{"draw":2},"characterArcs":{"draw":2},"wantNeed":{"draw":2},"pointOfView":{"draw":2},"sceneSequel":{"draw":2},"conflicts":{"draw":2},"showTell":{"draw":2},"worldWeb":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Story asset review ONLY: one asset (or two modes of one asset) per frame.
   Stills 0..17; no narration, no film timeline. Keep assets/story/showcase.json
   in the same order. All states are fully built; t is an explicit sample time. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, V = { ox: 0, oy: 0, s: 1 };
  const frames = [
    ['freytag', { highlight: 'climax' }],
    ['threeAct', { highlight: ['confrontation', 'beat2'] }],
    ['heroJourney', { highlight: 'stage3', cursor: .5 }],
    ['kishotenketsu', { highlight: 'ten' }],
    ['tensionCurve', { highlight: 'cycle1', cursor: .42 }],
    ['tensionCurve', { highlight: 'stakes', cursor: .81 }],
    ['characterArcs', { highlight: ['positive', 'negative', 'flat'] }],
    ['wantNeed', { highlight: 'choice' }],
    ['pointOfView', { modes: ['first', 'limited'], highlight: 'limited' }],
    ['pointOfView', { modes: ['omniscient', 'second'], highlight: 'omniscient' }],
    ['sceneSequel', { highlight: 'disaster' }],
    ['sceneSequel', { highlight: 'decision', t: 4.3 }],
    ['conflicts', { types: ['person', 'self', 'nature'], highlight: 'self' }],
    ['conflicts', { types: ['society', 'technology', 'fate'], highlight: 'society' }],
    ['showTell', { example: 'cold', highlight: 'detail' }],
    ['showTell', { example: 'nervous', highlight: 'detail' }],
    ['worldWeb', { activeEdge: 1, highlight: ['economy', 'politics'] }],
    ['worldWeb', { activeEdge: 5, highlight: ['politics', 'economy'], t: 4.7 }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(frames.length - 1, Number.isFinite(frame) ? Math.floor(frame) : 0));
      const [name, options] = frames[i], sample = Object.assign({ p: 1, t: 2.4, labels: true }, options);
      F.ground(ctx, 1280, 720, sample.t, { motes: { n: 42, seed: 71 } });
      EX[name].draw(ctx, V, sample);
      F.vignette(ctx, 1280, 720, .25);
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
