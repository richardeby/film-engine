/* Bare review: seti. Frame list: assets/seti/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"hrDiagram":{"draw":2},"transit":{"draw":2},"radialVelocity":{"draw":2},"directImaging":{"draw":2},"habitableZone":{"draw":2},"planetTypes":{"draw":2},"drake":{"draw":2},"radioTelescope":{"draw":2},"waterHole":{"draw":2},"wowSignal":{"draw":2},"messages":{"draw":2},"fermi":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* SETI asset review: 18 independent stills, not a film. Match showcase.json.
   Each frame pins p=1 and one informative time/state. No narration or audio.
   Review with index.html?scene=_assets-seti then renderFrame(0..17). */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const FRAMES = [
    ['hrDiagram', { mode: 'diagram', highlight: 'sun' }],
    ['hrDiagram', { mode: 'classes', highlight: 'G' }],
    ['transit', { phase: 0.5, radiusRatio: 0.15, highlight: 'dip' }],
    ['transit', { phase: 0.05, radiusRatio: 0.15, highlight: 'planet' }],
    ['radialVelocity', { phase: 0, highlight: 'spectrum' }],
    ['radialVelocity', { phase: 0.5, highlight: 'spectrum' }],
    ['directImaging', { suppress: 1, highlight: 'planet' }],
    ['habitableZone', { highlight: 'A' }],
    ['planetTypes', { group: 'small', highlight: 'miniNeptune' }],
    ['planetTypes', { group: 'large', highlight: 'hotJupiter' }],
    ['drake', { values: { R: 1, fp: 0.5, ne: 1, fl: 0.1, fi: 0.1, fc: 0.1, L: 1000 }, highlight: 'L' }],
    ['drake', { values: { R: 1, fp: 0.5, ne: 1, fl: 0.1, fi: 0.1, fc: 0.1, L: 100000 }, highlight: 'L' }],
    ['radioTelescope', { signal: 1, highlight: 'feed' }],
    ['waterHole', { highlight: 'H' }],
    ['wowSignal', { highlight: 'peak' }],
    ['messages', { mode: 'arecibo', highlight: 'grid' }],
    ['messages', { mode: 'carried', highlight: 'record' }],
    ['fermi', {}],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: FRAMES.length / 24,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(FRAMES.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const [name, opts] = FRAMES[i], time = 2.4;
      F.ground(ctx, 1280, 720, time, { motes: { n: 35, seed: 713, alpha: 0.35 } });
      EX[name].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: time, labels: true }, opts));
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
