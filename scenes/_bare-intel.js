/* Bare review: intel. Frame list: assets/intel/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"intelCycle":{"draw":2},"intelDisciplines":{"draw":2},"intelDeadDrop":{"draw":2},"intelBrushPass":{"draw":2},"intelConcealment":{"draw":2},"intelMicrodot":{"draw":2},"intelCaesar":{"draw":2},"intelOTP":{"draw":2},"intelEnigma":{"draw":2},"intelPublicKey":{"draw":2},"intelCells":{"draw":2},"intelLinks":{"draw":2},"intelDoubleAgent":{"draw":2},"intelCanary":{"draw":2},"intelACH":{"draw":2},"intelProbability":{"draw":2},"intelConfidence":{"draw":2},"intelTimeline":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Intel asset review ONLY. Each frame selects a complete board or key state.
   Not a film: do not play this 23-frame contact-sheet sequence as a lesson.
   The JSON frame index is assets/intel/showcase.json. No narration or audio. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const frames=[
    ['intelCycle',{highlight:5,t:3}],
    ['intelDisciplines',{mode:'grid',highlight:'GEOINT/IMINT',t:2}],
    ['intelDisciplines',{mode:'focus',id:'HUMINT',highlight:'HUMINT',t:2}],
    ['intelDeadDrop',{highlight:1,t:2}],
    ['intelBrushPass',{highlight:1,t:2}],
    ['intelConcealment',{highlight:1,t:2}],
    ['intelMicrodot',{highlight:2,t:2}],
    ['intelCaesar',{shift:3,letter:'A',t:2}],
    ['intelOTP',{highlight:2,t:2}],
    ['intelOTP',{mode:'decrypt',highlight:2,t:2}],
    ['intelEnigma',{positions:[0,0,0],letter:'A',signal:0.5,t:4}],
    ['intelEnigma',{positions:[0,0,0],letter:'A',signal:1,t:8}],
    ['intelPublicKey',{phase:1,highlight:'private',t:6}],
    ['intelCells',{highlight:'cutA',t:2}],
    ['intelLinks',{pathProgress:1,highlight:'B',t:2}],
    ['intelDoubleAgent',{highlight:'left',t:2}],
    ['intelDoubleAgent',{highlight:'right',t:2}],
    ['intelCanary',{match:1,highlight:1,t:2}],
    ['intelACH',{highlight:['1:1','2:2'],t:2}],
    ['intelProbability',{highlight:4,t:2}],
    ['intelConfidence',{highlight:'moderate',t:2}],
    ['intelTimeline',{page:0,highlight:0,t:2}],
    ['intelTimeline',{page:1,highlight:4,t:2}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(frames.length-1,Number.isFinite(frame)?Math.floor(frame):0)),entry=frames[f];
      F.ground(ctx,1280,720,entry[1].t,{motes:{n:28,seed:81,alpha:0.35}});
      EX[entry[0]].draw(ctx,V,Object.assign({p:1,labels:true},entry[1]));
    }
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
