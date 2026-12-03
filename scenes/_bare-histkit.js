/* Bare review: histkit. Frame list: assets/histkit/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"histTimeline":{"draw":2},"histRiseFall":{"draw":2},"histTree":{"draw":2},"histCauses":{"draw":2},"histIcons":{"draw":2},"histPopulation":{"draw":2},"histInventions":{"draw":2},"histRegions":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* History asset review, not a film. Frames 0–21 are independent stills.
   Each uses a fully built piece and a chosen animation time. No narration/audio.
   Frame descriptions also live in assets/histkit/showcase.json. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const frames = [
    { label: 'Parallel periods: Egypt, Mesopotamia, Indus, China, Greece', piece: 'histTimeline', options: { page: 0, highlight: 'indus' } },
    { label: 'Parallel periods: Rome, Maya, Persia, Aksum, Inca', piece: 'histTimeline', options: { page: 1, highlight: 'maya' } },
    { label: 'Fictional empire: schematic extent over time', piece: 'histRiseFall', options: { highlight: 'peak' } },
    { label: 'Chinese dynasty strip: Sui, Tang, Song with gaps', piece: 'histRiseFall', options: { mode: 'dynasty', highlight: 'tang' } },
    { label: 'Fictional family: marriages, children and succession', piece: 'histTree', options: { highlight: ['c', 'ac'] } },
    { label: 'WWI: contributing factors, assassination trigger and decisions', piece: 'histCauses', options: { highlight: ['trigger', 'spark'] } },
    { label: 'Pyramid: apex and sloping face', piece: 'histIcons', options: { kind: 'pyramid', highlight: 'face' } },
    { label: 'Parthenon: pediment and eight Doric facade columns', piece: 'histIcons', options: { kind: 'parthenon', highlight: 'columns' } },
    { label: 'Colosseum: three arcaded tiers and attic', piece: 'histIcons', options: { kind: 'colosseum', highlight: 'arches' } },
    { label: 'Castle: battlements and gate', piece: 'histIcons', options: { kind: 'castle', highlight: 'battlements' } },
    { label: 'Gothic cathedral: rose window and pointed portal', piece: 'histIcons', options: { kind: 'cathedral', highlight: 'rose' } },
    { label: 'Pagoda: finial and projecting eaves', piece: 'histIcons', options: { kind: 'pagoda', highlight: 'eaves' } },
    { label: 'Ziggurat: upper shrine and stairway', piece: 'histIcons', options: { kind: 'ziggurat', highlight: 'stairs' } },
    { label: 'Scroll: rolled edge and writing support', piece: 'histIcons', options: { kind: 'scroll', highlight: 'roll' } },
    { label: 'Sword: blade and crossguard', piece: 'histIcons', options: { kind: 'sword', highlight: 'guard' } },
    { label: 'Wooden printing press: screw and type bed', piece: 'histIcons', options: { kind: 'press', phase: 0.6, highlight: 'screw' } },
    { label: 'Population: 1 CE estimates and 1804, 1927, 2022 milestones', piece: 'histPopulation', options: { highlight: 'eight' } },
    { label: 'Population: magnified selected estimate range for 1 CE', piece: 'histPopulation', options: { mode: 'range', highlight: 'early' } },
    { label: 'Inventions: wheel, writing, press, Newcomen and Watt', piece: 'histInventions', options: { page: 0, highlight: 'press' } },
    { label: 'Inventions: telephone, flight, computers, ARPANET and Web', piece: 'histInventions', options: { page: 1, highlight: 'web' } },
    { label: 'Schematic regions: two-way trade and migration', piece: 'histRegions', options: { kinds: ['trade', 'migration'] } },
    { label: 'Schematic regions: campaign direction, not geography', piece: 'histRegions', options: { kinds: ['campaign'], highlight: 'campaign' } },
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    reviewFrames: frames.map((r, frame) => ({ frame, label: r.label })),
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(frames.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const item = frames[i], time = 2.4 + i * 0.13;
      F.ground(ctx, 1280, 720, time, { motes: { n: 40, seed: 61, alpha: 0.45 } });
      EX[item.piece].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: time }, item.options));
      F.vignette(ctx, 1280, 720, 0.2);
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
