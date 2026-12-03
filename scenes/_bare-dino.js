/* Bare review: dino. Frame list: assets/dino/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"geologicTime":{"draw":2},"dinosaur":{"gallery":2,"draw":2},"sizeComparison":{"draw":2},"notDinosaurs":{"draw":2},"dinoTree":{"draw":2},"fossil":{"draw":2},"kpg":{"draw":2},"feathers":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Dino assets review plate: one still per frame, NOT a film. Frames 0..15.
   Frame labels also live in assets/dino/showcase.json. Fixed illustrative times
   make each frame a useful built state, independent of the scene clock.
   Use index.html?scene=_assets-dino with the existing renderer externally. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const plates=[
    ['Earth eons and expanded Phanerozoic bands','geologicTime','draw',{zoom:0,highlight:'mesozoic'}],
    ['Mesozoic zoom: Triassic, Jurassic, Cretaceous dates','geologicTime','draw',{zoom:1,highlight:'cretaceous'}],
    ['Gallery: T. rex, Triceratops, Stegosaurus, Brachiosaurus','dinosaur','gallery',{page:0}],
    ['Gallery: feathered Velociraptor, Spinosaurus, Ankylosaurus, Parasaurolophus','dinosaur','gallery',{page:1,highlight:{feathers:1}}],
    ['Brachiosaurus, adult human and city bus at one scale','sizeComparison','draw',{species:'brachiosaurus'}],
    ['Small Velociraptor, adult human and city bus at one scale','sizeComparison','draw',{species:'velociraptor',highlight:'dinosaur'}],
    ['Not dinosaurs: pterosaurs and plesiosaurs, with relationships','notDinosaurs','draw',{page:0}],
    ['Not dinosaurs: mosasaurs and Dimetrodon, with relationships','notDinosaurs','draw',{page:1}],
    ['Traditional dinosaur tree: Ornithischia, Saurischia and birds','dinoTree','draw',{view:'tree',highlight:'theropoda'}],
    ['Birds nested within theropods; shared ancestry with raptors','dinoTree','draw',{view:'birds',highlight:'birds'}],
    ['Fossil pathway: buried bone, mineral-filled pores and replacement distinction','fossil','draw',{stage:2,highlight:'minerals'}],
    ['Fossil pathway: uplift, erosion, exposure and discovery','fossil','draw',{stage:4,highlight:'discovery'}],
    ['K-Pg: Chicxulub impact, debris, darkness, cooling, disrupted food webs','kpg','draw',{view:'effects',phase:1,highlight:'debris'}],
    ['K-Pg: selected survivors, including birds as living dinosaurs','kpg','draw',{view:'survivors',highlight:'birds'}],
    ['Feather forms and the inferred evolutionary model','feathers','draw',{view:'forms',highlight:'flight'}],
    ['Flight feather: shaft, vane barbs, enlarged barbules and hooklets','feathers','draw',{view:'detail',highlight:'shaft'}]
  ];
  window.SCENE={
    explain:true,fps:24,duration:plates.length/24,
    info(){return {kind:'asset-review-stills',frames:plates.length,labels:plates.map(p=>p[0])};},
    draw(ctx,t,frame){
      const index=Math.max(0,Math.min(plates.length-1,Math.floor(Number.isFinite(frame)?frame:0)));
      const plate=plates[index],fixedTime=2.4;
      F.ground(ctx,1280,720,fixedTime,{motes:{n:28,seed:86,alpha:0.3}});
      E[plate[1]][plate[2]](ctx,V,Object.assign({p:1,t:fixedTime,labels:true},plate[3]));
    }
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
