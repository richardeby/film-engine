/* Bare review: astro2. Frame list: assets/astro2/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"blackHole":{"draw":2},"cosmicHistory":{"draw":2},"cmb":{"draw":2},"expansion":{"draw":2},"darkMatter":{"draw":2},"cosmicInventory":{"draw":2},"rocket":{"draw":2},"orbitalTransfer":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* [astro2] Review plates, one per integer frame, NOT a film.
   Frames 0..14 match assets/astro2/showcase.json. Every piece is fully built;
   fixed local t/phase values expose the intended state independently of frame/fps.
   Render stills only. No narration, cues, external resources or async loading. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const plates = [
    ['blackHole', {mode: 'structure', t: 2.4, highlight: 'photon'}],
    ['blackHole', {mode: 'tides', t: 4.8, phase: 0.85, highlight: 'tides'}],
    ['cosmicHistory', {mode: 'early', t: 3, highlight: 'atoms'}],
    ['cosmicHistory', {mode: 'late', t: 3, highlight: 'galaxies'}],
    ['cmb', {mode: 'spectrum', t: 2, highlight: 'spectrum'}],
    ['cmb', {mode: 'sky', t: 2, highlight: {warm: 1, cool: 1}}],
    ['expansion', {mode: 'hubble', t: 2, highlight: 'law'}],
    ['expansion', {mode: 'analogy', t: 2, scaleFactor: 2, highlight: 'wave'}],
    ['darkMatter', {mode: 'rotation', t: 2, highlight: 'observed'}],
    ['darkMatter', {mode: 'lensing', t: 2, beta: 0.35, highlight: 'images'}],
    ['cosmicInventory', {t: 2, highlight: 'ordinary'}],
    ['rocket', {mode: 'thrust', t: 2, highlight: 'forces'}],
    ['rocket', {mode: 'staging', t: 3, phase: 0.85, highlight: 'stage'}],
    ['orbitalTransfer', {mode: 'transfer', t: 3, phase: 0.45, highlight: 'transfer'}],
    ['orbitalTransfer', {mode: 'window', t: 3, days: 0, highlight: 'window'}]
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: plates.length / 24,
    draw(ctx, t, frame) {
      const i = Number.isFinite(frame) ? F.clamp(Math.floor(frame), 0, plates.length - 1) : 0;
      const plate = plates[i];
      F.ground(ctx, 1280, 720, plate[1].t, {motes: {n: 36, seed: 27, alpha: 0.45}});
      EX[plate[0]].draw(ctx, {ox: 0, oy: 0, s: 1}, Object.assign({p: 1, labels: true}, plate[1]));
    }
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
