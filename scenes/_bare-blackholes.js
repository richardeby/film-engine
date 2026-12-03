/* Bare review: blackholes. Frame list: assets/blackholes/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"blackholesFormation":{"draw":2},"blackholesSpin":{"draw":2},"blackholesAccretion":{"draw":2},"blackholesLensing":{"draw":2},"blackholesEHT":{"draw":2},"blackholesMerger":{"draw":2},"blackholesHawking":{"draw":2},"blackholesTime":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Black holes: review stills, not a film. One fully built state per integer frame.
   No narration, audio, external resources or persistent animation state. */
(function(){'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const assets=[
    ['blackholesFormation',{mode:'collapse',phase:.7}],
    ['blackholesFormation',{mode:'scales'}],
    ['blackholesSpin',{spin:.8}],
    ['blackholesAccretion',{jets:true}],
    ['blackholesLensing',{mode:'paths'}],
    ['blackholesLensing',{mode:'ring'}],
    ['blackholesEHT',{target:'m87'}],
    ['blackholesEHT',{target:'sgrA'}],
    ['blackholesMerger',{phase:.45,t:4.5}],
    ['blackholesMerger',{phase:.86,t:8.6}],
    ['blackholesHawking',{massSolar:10}],
    ['blackholesHawking',{massSolar:1e6}],
    ['blackholesTime',{radiusRs:4/3,t:3}],
    ['blackholesTime',{radiusRs:1.05,t:3}]
  ];
  window.SCENE={explain:true,fps:24,duration:assets.length/24,assets,
    info:()=>({kind:'asset review stills',visualReview:'pending',count:assets.length}),
    draw(ctx,t,frame){const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,assets.length-1),[name,opt]=assets[i];
      F.ground(ctx,1280,720,2,{motes:{n:20,seed:49,alpha:.3}});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2,labels:true},opt));
    }
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
