/* Bare review: intel2. Frame list: assets/intel2/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"intel2Timeline":{"draw":2},"cambridgeFive":{"draw":2},"venona":{"draw":2},"midway":{"draw":2},"reconnaissance":{"draw":2},"agentTimeline":{"draw":2},"sigint":{"draw":2},"killChain":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* intel2 review page: one fully built asset/key moment per frame, 0..14.
   NOT a narrated video. Matching frame descriptions: assets/intel2/showcase.json.
   Fixed local animation times make each still informative independently. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const FRAMES=[
    ['intel2Timeline',{highlight:['venona','u2','cuba']}],
    ['cambridgeFive',{highlight:['burgess','maclean'],defections:1}],
    ['cambridgeFive',{highlight:'philby',defections:1}],
    ['venona',{mode:'reused',reveal:0.85,highlight:'pad'}],
    ['venona',{mode:'unique',reveal:1,highlight:'pad'}],
    ['midway',{step:1,highlight:'partial'}],
    ['midway',{step:3,highlight:'confirm'}],
    ['reconnaissance',{mode:'u2',exposure:1,highlight:'camera'}],
    ['reconnaissance',{mode:'corona',returnProgress:1,highlight:'recovery'}],
    ['agentTimeline',{person:'ames',highlight:'arrest'}],
    ['agentTimeline',{person:'hanssen',highlight:'arrest'}],
    ['sigint',{mode:'direction',highlight:'a'}],
    ['sigint',{mode:'traffic',highlight:'d'}],
    ['killChain',{active:2}],
    ['killChain',{active:2,blockedAt:3,highlight:'delivery'}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:FRAMES.length/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(FRAMES.length-1,Math.floor(frame)));
      F.ground(ctx,1280,720,2.4,{motes:{seed:29,n:35}});
      const entry=FRAMES[i];
      EX[entry[0]].draw(ctx,V,Object.assign({p:1,t:2.4,labels:true},entry[1]));
      F.vignette(ctx,1280,720,0.22);
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
