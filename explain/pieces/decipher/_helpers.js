/* Lost writing pack helpers. Design frame 1280 x 720; V maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; FLAT Night lab palette; minimum text 36px.
   Parts own all painted commands. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H={};
  H.draw=(ctx,V,options,fn)=>{
    const o=K.state(options,{labels:'boolean'});
    // p is the site's build-clock, never a visibility envelope. Direct callers
    // can use t/duration or phase. Every seek starts from the complete diagram.
    const duration=Math.max(1,K.number(options?.duration,{fallback:16}));
    o.clock=16*F.clamp(Number.isFinite(options?.phase)?options.phase:
      Number.isFinite(options?.p)?options.p:o.t/duration);
    o.clockScale=16/duration;
    o.overlays=[];
    if(!o.alpha)return;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{fn(o);o.overlays.forEach(paint=>paint());});
  };
  H.part=(ctx,o,id,kind,fn,index=0)=>K.scope(ctx,{id,kind},()=>{
    const hot=K.hot(o.highlight,{id,index,arrays:'map'});
    const previous=o.owner;o.owner={id,kind};
    try{return K.paint(ctx,{ease:'linear'},()=>fn(hot?C.coral:null));}finally{o.owner=previous;}
  });
  // Transport is painted above cards but still belongs to its original named
  // part. Reuse prevents duplicate IDs and keeps selection/hide semantics.
  H.overlay=(ctx,o,paint)=>{
    const {id,kind}=o.owner;
    o.overlays.push(()=>K.scope(ctx,{id,kind,mode:'fragment'},paint));
  };
  // Authored result timing follows the normalized mechanism clock.
  H.progress=(o,start,end)=>F.smooth(F.seg(o.clock,start,end));
  // A result has a quiet, readable placeholder from frame zero. Its ink grows
  // across the fixed-size result on arrival; neither text nor cards pop/scale.
  // The exact original paint is used at completion (no extra final commands).
  H.resolve=(ctx,p,[x,y,w,h],paint)=>{
    if(p>=1){paint();return;}
    K.paint(ctx,{alpha:.45,ease:'linear'},paint);
    if(p<=0)return;
    ctx.save();ctx.beginPath();ctx.rect(x,y,w*p,h);ctx.clip();paint();ctx.restore();
  };
  H.sign=(ctx,x,y,i,color=C.tealLt)=>{
    const shapes=[[[0,28],[14,0],[28,28],[14,17],[0,28]],[[0,0],[28,0],[14,14],[14,28]],[[0,0],[0,28],[28,14],[0,0]]];
    K.path(ctx,{points:shapes[i%3].map(([a,b])=>[x+a,y+b]),stroke:color,width:4,isolate:false});
  };
  EX.decipher=H;
})();
