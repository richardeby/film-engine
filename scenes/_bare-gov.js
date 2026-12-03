/* Bare review: gov. Frame list: assets/gov/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"govTypes":{"draw":2},"govPowers":{"draw":2},"govExecutive":{"draw":2},"govTerritory":{"draw":2},"govElections":{"draw":2},"govBill":{"draw":2},"govConstitution":{"draw":2},"govCompare":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Government assets: a still-review page, not a film. Frames 0..14 match
   assets/gov/showcase.json. All pieces are fully built; t is intentionally
   fixed per frame so a review still is independent of playback history. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN;
  const frames=[
    ['govTypes',{page:0}],['govTypes',{page:1}],
    ['govPowers',{view:'laws',highlight:'legislative'}],['govPowers',{view:'courts',highlight:'judicial'}],
    ['govExecutive',{system:'presidential'}],['govExecutive',{system:'parliamentary'}],
    ['govTerritory',{highlight:'federal'}],
    ['govElections',{method:'compare'}],['govElections',{method:'irv',round:0,transfer:1}],
    ['govBill',{view:'passage'}],['govBill',{view:'veto',outcome:'override'}],
    ['govConstitution',{view:'framework'}],['govConstitution',{view:'amendment'}],
    ['govCompare',{page:0}],['govCompare',{page:1}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),spec=frames[i],at=2.4+i*0.19;
      F.ground(ctx,1280,720,at,{motes:{n:36,seed:71,alpha:0.5}});
      EX[spec[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:at,labels:true},spec[1]));
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
