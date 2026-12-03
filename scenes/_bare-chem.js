/* Bare review: chem. Frame list: assets/chem/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"atom":{"draw":2},"periodicTable":{"draw":2},"bonds":{"draw":2},"chemMolecule":{"draw":2},"reaction":{"draw":2},"energyDiagram":{"draw":2},"matter":{"draw":2},"ph":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Chemistry asset contact sheet: seventeen independent stills, not a film.
   Frames match assets/chem/showcase.json. The table uses the supplied elements.js
   data, with an overview and halogen-region zoom. No narration or media generation.
   Built p=1; selected animation times are intentional and independent of frame.
   Other molecules/reactions can be selected through the documented piece APIs. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit;
  const full = { ox: 0, oy: 0, s: 1 };
  function water(ctx) {
    const o = { p: 1, t: 2, labels: true };
    K.heading(ctx, 'Water · two representations', o);
    EX.chemMolecule.draw(ctx, { ox: 325, oy: 320, s: 1.45 }, { id: 'H2O', p: 1, t: 2, labels: false });
    EX.chemMolecule.draw(ctx, { ox: 930, oy: 320, s: 1.45 }, { id: 'H2O', mode: 'space-filling', p: 1, t: 2, labels: false });
    K.label(ctx, 'Ball-and-stick', 325, 155, 1, { align: 'center' });
    K.label(ctx, 'Space-filling', 930, 155, 1, { align: 'center' });
    K.label(ctx, 'H₂O', 325, 530, 1, { align: 'center' });
    K.label(ctx, 'H₂O', 930, 530, 1, { align: 'center' });
    // This angle is in the displayed plane; the coordinates use exactly 104.5°.
    ctx.strokeStyle = F.C.tealLt; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(325, 320, 88, 37.75 * Math.PI / 180, 142.25 * Math.PI / 180); ctx.stroke();
    K.leader(ctx, o, { x: 268, y: 393, route: [[268, 470], [70, 470], [70, 583], [90, 583]], lx: 100, ly: 570, text: 'H–O–H ≈ 104.5°' });
    K.label(ctx, 'O red · H white', 780, 570, 1);
    K.note(ctx, 'CPK colour convention · sizes are illustrative.', o);
  }
  function molecularGeometry(ctx) {
    const o = { p: 1, t: 2, labels: true };
    K.heading(ctx, 'Molecular shape · projections and limits', o);
    EX.chemMolecule.draw(ctx, { ox: 320, oy: 325, s: 1.3 }, { id: 'CH4', p: 1, t: 2, highlight: 'C' });
    // Glucose needs a wider field; its compact balls use CPK colours without text.
    EX.chemMolecule.draw(ctx, { ox: 955, oy: 330, s: 0.72 }, { id: 'glucose', p: 1, t: 2, labels: false });
    K.label(ctx, 'Tetrahedral methane', 320, 148, 1, { align: 'center' });
    K.label(ctx, 'Glucose ring', 940, 148, 1, { align: 'center' });
    K.label(ctx, '3D angles ≈ 109.5°', 80, 570, 1);
    K.label(ctx, 'C₆H₁₂O₆', 960, 535, 1, { align: 'center' });
    K.label(ctx, 'Connectivity only', 960, 580, 1, { align: 'center' });
    K.note(ctx, 'Methane: wedge toward / hashes away. Glucose: no stereochemistry.', o);
  }
  const frames = [
    ctx => EX.atom.draw(ctx, full, { z: 20, mass: 40, symbol: 'Ca', p: 1, t: 2, highlight: 3 }),
    ctx => EX.atom.draw(ctx, full, { view: 'cloud', p: 1, t: 2 }),
    ctx => EX.periodicTable.draw(ctx, full, { p: 1, t: 2, group: 17, selected: 17 }),
    ctx => EX.periodicTable.draw(ctx, full, { p: 1, t: 2, group: 17, selected: 17, zoom: 1 }),
    ctx => EX.bonds.draw(ctx, full, { kind: 'ionic', p: 1, u: 1, t: 2, highlight: true }),
    ctx => EX.bonds.draw(ctx, full, { kind: 'hydrogen', p: 1, u: 1, t: 2, highlight: true }),
    water,
    molecularGeometry,
    ctx => EX.reaction.draw(ctx, full, { id: 'methane', p: 1, u: 0.2, t: 2, highlight: 'a:0' }),
    ctx => EX.reaction.draw(ctx, full, { id: 'methane', p: 1, u: 0.78, t: 2, highlight: 'a:0' }),
    ctx => EX.reaction.draw(ctx, full, { id: 'photosynthesis', p: 1, u: 1, t: 2 }),
    ctx => EX.energyDiagram.draw(ctx, full, { kind: 'exothermic', p: 1, t: 2, highlight: 'transition' }),
    ctx => EX.energyDiagram.draw(ctx, full, { kind: 'endothermic', p: 1, t: 2, highlight: 'transition' }),
    ctx => EX.matter.draw(ctx, full, { temperature: 180, p: 1, t: 2, highlight: 'solid' }),
    ctx => EX.matter.draw(ctx, full, { temperature: 600, p: 1, t: 2, highlight: 'gas' }),
    ctx => EX.ph.draw(ctx, full, { value: 2, p: 1, t: 2, highlight: 'acid' }),
    ctx => EX.ph.draw(ctx, full, { value: 10, p: 1, t: 2, highlight: 'base' }),
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    draw(ctx, t, frame) {
      F.ground(ctx, 1280, 720, t, { motes: { n: 35, seed: 73, alpha: 0.35 } });
      const i = Math.max(0, Math.min(frames.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      frames[i](ctx);
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
