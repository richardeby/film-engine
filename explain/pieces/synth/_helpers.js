/* Synth pack helpers (AI voices and deepfakes). Design frame 1280 x 720;
   V={ox,oy,s} maps design pixels. Shared options p=1,t=0,alpha=1,labels=true,
   highlight string/index/map. The page clock is 16*p seconds: p=0 is the calm
   opening picture, p=1 the finished picture. Pieces run their mechanism
   through the shared motion types (EXPLAIN.motion); these helpers only own
   state, parts and text, the same page layout as the craft pack. Pure and
   deterministic: no background, clocks, randomness or frame history.
   FLAT Night lab palette; 36px minimum text. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H={};
  H.DURATION=16;
  H.state=options=>{
    const o=K.state(options,{labels:'boolean'});
    o.clock=H.DURATION*F.clamp(K.number(options.phase,{fallback:K.number(options.p,{fallback:1})}));
    return o;
  };
  H.draw=(ctx,V,options,fn)=>{
    const o=H.state(options);
    if(!o.alpha)return;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>fn(o));
  };
  // One named, highlightable part. fn(hot) receives the highlight colour or null.
  H.part=(ctx,o,id,kind,fn,index=0)=>K.scope(ctx,{id,kind},()=>{
    const hot=K.hot(o.highlight,{id,index,arrays:'map'});
    return fn(hot?C.coral:null);
  });
  H.text=(ctx,text,x,y,extra={})=>K.text(ctx,{text,x,y,size:36,weight:500,color:C.text,align:'left',enter:'direct',...extra});
  // Title, the current stage's name (the only stage label shown) and a note at
  // the bottom. Annotations hide at labels:false; depicted words stay.
  H.title=(ctx,o,title)=>o.labels&&H.part(ctx,o,'title','title',hot=>H.text(ctx,title,64,72,{size:44,color:hot||C.text}));
  H.stage=(ctx,o,text,x=64,y=124,align='left')=>o.labels&&H.part(ctx,o,'stage','label',hot=>H.text(ctx,text,x,y,{color:hot||C.amber,align}));
  H.note=(ctx,o,text,y=694)=>o.labels&&H.part(ctx,o,'note','label',hot=>H.text(ctx,text,64,y,{color:hot||C.textDim}));
  H.mix=(a,b,p)=>EX.motion.mixColor(a,b,F.clamp(p));
  // Sub-step i of n inside one change, eased; each runs alone (one mover at a time).
  H.sub=(p,i,n)=>F.smooth(F.seg(p,i/n,(i+1)/n));
  if(EX.synthKit)throw Error('Synth helper collision');
  EX.synthKit=H;
})();
