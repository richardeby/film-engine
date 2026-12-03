/* Quantum-computing pack helpers: EXPLAIN.qcompKit. Requires FLAT, film, parts.
   Design plane 1280x720; draw(ctx,V,o), V={ox:0,oy:0,s:1} by default.
   Common options: p=1, t=0 seconds, alpha=1, labels=true, highlight=name or
   {partName:strength}. Native parts/only/except follow PARTS.md. Pure drawing;
   no canvas allocation, timers, fetch, random state, or other pack dependencies.
   Text is >=36 design px. Model numbers are not interpolated during entrances.
   p fades each scope; t breathes an explicitly highlighted scope (editorial).
   Nested scopes resolve p/highlight locally, so children can build independently.
*/
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, P=EX.parts, C=F.C, K={};
  K.num=(v,d=0)=>Number.isFinite(v)?v:d;
  K.unit=(v,d=0)=>F.clamp(K.num(v,d));
  K.int=(v,d,a,b)=>Math.floor(F.clamp(K.num(v,d),a,b));
  K.percent=v=>(100*v).toFixed(1)+'%';
  K.fixed=(v,d=3)=>(Math.abs(v)<1e-12?0:v).toFixed(d);
  K.stage=(o,n,seconds=2)=>K.int(o.step,Math.floor(Math.max(0,K.num(o.t))/seconds),0,n-1);
  K.begin=(ctx,V,o)=>{
    o=o||{};V=V||{};
    ctx.save();ctx.translate(K.num(V.ox),K.num(V.oy));
    const scale=F.clamp(K.num(V.s,1),.001,100);ctx.scale(scale,scale);
    ctx.globalAlpha*=K.unit(o.alpha,1);ctx.lineCap='round';ctx.lineJoin='round';
    return {p:K.unit(o.p,1),t:K.num(o.t),labels:o.labels!==false,raw:o,path:'',hot:0,explicit:false};
  };
  K.part=(ctx,s,id,kind,fn)=>P.part(ctx,id,kind,()=>{
    const path=s.path?s.path+'/'+id:id, v=(s.raw.parts||{})[path]||{};
    const explicit=s.explicit||Number.isFinite(v.p);
    let p=P.progress(s.p);
    // The generic legacy fallback permits traversal at zero. This pack always
    // traverses, so keep unrelated scopes invisible when only a child builds.
    if(s.p===0&&!explicit)p=0;
    const h=s.raw.highlight;
    let hot=typeof h==='string'?(h===id||h===path?1:s.hot):h&&typeof h==='object'?K.unit(h[path],K.unit(h[id],s.hot)):K.unit(h,s.hot);
    const nativeHot=P.hot(path,hot);hot=nativeHot===true?1:K.unit(nativeHot);
    return fn({...s,path,p,hot,explicit});
  });
  K.paint=(ctx,s,color,fn)=>{
    ctx.save();try{
      ctx.globalAlpha*=F.ease.out(s.p);
      const pulse=.88+.12*Math.sin(s.t*2.5);
      const ink=F.mixHex(color||C.teal,C.coral,s.hot*pulse);
      ctx.fillStyle=ink;ctx.strokeStyle=ink;fn();
    }finally{ctx.restore();}
  };
  K.box=(ctx,s,x,y,w,h,color=C.tealDk,r=18)=>K.paint(ctx,s,color,()=>{
    ctx.beginPath();F.rrect(ctx,x,y,Math.max(0,w),Math.max(0,h),r);ctx.fill();
  });
  K.dot=(ctx,s,x,y,r,color=C.teal)=>K.paint(ctx,s,color,()=>{
    ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,F.TAU);ctx.fill();
  });
  K.ring=(ctx,s,x,y,r,color=C.tealLt,width=3)=>K.paint(ctx,s,color,()=>{
    ctx.lineWidth=width;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,F.TAU);ctx.stroke();
  });
  K.line=(ctx,s,pts,color=C.blueLt,width=3,dash=[])=>K.paint(ctx,s,color,()=>{
    ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();
  });
  K.arrow=(ctx,s,pts,color=C.amber)=>K.paint(ctx,s,color,()=>F.arrow(ctx,pts,1,{color:ctx.fillStyle,width:4}));
  K.text=(ctx,s,id,text,x,y,size=36,color=C.text,align='left')=>{
    if(!s.labels)return;
    K.part(ctx,s,id,'label',q=>K.paint(ctx,q,color,()=>F.text(ctx,String(text),x,y,{size,color:ctx.fillStyle,align,weight:600})));
  };
  K.header=(ctx,s,title,sub)=>K.part(ctx,s,'title','title',q=>{
    K.text(ctx,q,'heading',title,56,64,46);
    K.text(ctx,q,'subtitle',sub,56,115,36,C.textDim);
  });
  K.note=(ctx,s,text)=>K.text(ctx,s,'note',text,56,680,36,C.textDim);
  K.error=(ctx,s,text)=>s.labels && K.part(ctx,s,'invalid-input','card',q=>{
    K.box(ctx,q,56,240,1168,150,C.navy);
    K.text(ctx,q,'heading','Input needs correction',82,292,40,C.coral);
    K.text(ctx,q,'detail',text,82,353,36);
  });
  K.probability=(ctx,s,id,label,value,x,y,w=420,color=C.teal)=>K.part(ctx,s,id,'bar',q=>{
    K.box(ctx,q,x,y,w,30,C.ink,10);
    if(value>0)K.box(ctx,q,x,y,w*value,30,color,10);
    K.content(ctx,q,'value',label+'  '+K.percent(value),x,y+76);
  });
  K.gate=(ctx,s,id,name,x,y)=>K.part(ctx,s,id,'node',q=>{
    K.box(ctx,q,x-34,y-34,68,68,C.blue,12);
    K.content(ctx,q,'symbol',name,x,y+13,40,C.text,'center');
  });
  K.cnot=(ctx,s,id,x,y0,y1)=>K.part(ctx,s,id,'group',q=>{
    K.part(ctx,q,'link','edge',r=>K.line(ctx,r,[[x,y0],[x,y1]],C.tealLt,4));
    K.part(ctx,q,'control','node',r=>K.dot(ctx,r,x,y0,11,C.tealLt));
    K.part(ctx,q,'target','node',r=>{
      K.dot(ctx,r,x,y1,25,C.navy);K.ring(ctx,r,x,y1,25,C.tealLt,4);
      K.line(ctx,r,[[x-16,y1],[x+16,y1]],C.tealLt,4);
      K.line(ctx,r,[[x,y1-16],[x,y1+16]],C.tealLt,4);
    });
  });
  K.register=(name,api)=>{
    if(!/^qcomp[A-Z]/.test(name)||EX[name])throw Error('qcomp export collision: '+name);
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;
  };
  EX.qcompKit=K;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  K.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return K.text(...args);
  };
})();
