/* Audio pack helpers: EXPLAIN.audioKit. Requires FLAT, film.js and parts.js.
   Local units are 1280x720 design pixels; V={ox:0,oy:0,s:1} maps into a scene.
   Common options: p:1, t:0 seconds, alpha:1, labels:true, highlight: ID, IDs[],
   or {ID:0..1}; plus native parts/only/except. All calls are deterministic.
   Geometry uses FLAT tokens; numeric charts use straight sampled segments.
   Every semantic scope resolves progress/highlight locally, including captions.
   No sound is produced. No dependency on any other subject pack. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.clamp=(v,d,a,b)=>F.clamp(H.num(v,d),a,b);
  H.fmt=(v,d=1)=>String(Number(v.toFixed(d)));
  H.time=o=>H.num(o.t);
  H.phase=(o,period=6)=>F.mod(H.time(o),period)/period;
  H.pick=(v,choices,d)=>choices.includes(v)?v:d;
  H.hi=(o,id)=>typeof o.highlight==='string'?+(o.highlight===id):Array.isArray(o.highlight)?+o.highlight.includes(id):H.clamp(o.highlight&&o.highlight[id],0,0,1);
  H.stage=(ctx,V,o,fn)=>{
    V=V||{};ctx.save();
    try{ctx.translate(H.num(V.ox),H.num(V.oy));const s=H.clamp(V.s,1,.001,100);ctx.scale(s,s);
      ctx.globalAlpha*=H.clamp(o.alpha,1,0,1);ctx.lineCap='round';ctx.lineJoin='round';fn();
    }finally{ctx.restore();}
  };
  const highlightStack=[],idStack=[]; // lexical only; emptied in finally on every draw
  H.part=(ctx,o,id,kind,fn,base=C.tealLt)=>P.part(ctx,id,kind,()=>{
    const full=idStack.length?idStack.at(-1)+'/'+id:id;
    const p=H.clamp(P.progress(o.p),1,0,1),hot=H.clamp(P.hot(id,Math.max(H.hi(o,full),H.hi(o,id),highlightStack.at(-1)||0)),0,0,1);
    highlightStack.push(hot);idStack.push(full);
    try{fn(p,F.mixHex(base,C.coral,hot));}finally{highlightStack.pop();idStack.pop();}
  });
  H.paint=(ctx,p,fn)=>{if(p<=0)return;ctx.save();try{ctx.globalAlpha*=F.ease.out(p);fn();}finally{ctx.restore();}};
  H.line=(ctx,points,color=C.blueLt,width=3,p=1,dash=[])=>H.paint(ctx,p,()=>{
    if(points.length<2)return;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,points);ctx.stroke();
  });
  H.curve=(ctx,points,color,p=1,width=5)=>{
    if(points.length<2||p<=0)return;
    H.line(ctx,F.sub(F.poly(points),0,p),color,width,p);
  };
  H.box=(ctx,x,y,w,h,color,p=1,r=14)=>H.paint(ctx,p,()=>{
    if(w<=0||h<=0)return;ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();
  });
  H.dot=(ctx,x,y,r,color,p=1)=>H.paint(ctx,p,()=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();});
  H.arrow=(ctx,a,b,color,p=1)=>{if(Math.hypot(b[0]-a[0],b[1]-a[1])>.01)F.arrow(ctx,[a,b],p,{color,width:4,head:10});};
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.label(...args); };
  H.label=(ctx,o,id,text,x,y,extra={})=>H.part(ctx,o,id,'label',(p,c)=>{
    F.label(ctx,String(text),x,y,p,{size:36,shadow:false,...extra,color:c});
  },extra.color||C.text);
  H.title=(ctx,o,title,sub)=>H.part(ctx,o,'title','title',()=>{
    H.annotation(ctx,o,'heading',title,56,65,{size:44});
    if(sub)H.annotation(ctx,o,'subtitle',sub,56,113,{color:C.textDim});
  });
  H.note=(ctx,o,text)=>H.annotation(ctx,o,'note',text,56,681,{color:C.textDim});
  H.samples=(fn,n=320)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  H.plot=(x,y,w,h,x0,x1,y0,y1)=>({x,y,w,h,x0,x1,y0,y1,
    X:v=>x+(v-x0)/(x1-x0)*w,Y:v=>y+h-(v-y0)/(y1-y0)*h});
  H.axes=(ctx,o,id,g,xticks,yticks,xlabel,ylabel)=>H.part(ctx,o,id,'axis',(p,c)=>{
    H.line(ctx,[[g.x,g.y],[g.x,g.y+g.h],[g.x+g.w,g.y+g.h]],c,2,p);
    xticks.forEach(([v,label],i)=>{const x=g.X(v);H.line(ctx,[[x,g.y],[x,g.y+g.h]],F.rgba(C.blueLt,.15),1,p);
      H.label(ctx,o,'x-'+i,label,x,g.y+g.h+43,{align:v===g.x0?'left':v===g.x1?'right':'center'});});
    yticks.forEach(([v,label],i)=>{const y=g.Y(v);H.line(ctx,[[g.x,y],[g.x+g.w,y]],F.rgba(C.blueLt,.15),1,p);
      H.label(ctx,o,'y-'+i,label,g.x-18,y+12,{align:'right'});});
    if(xlabel)H.label(ctx,o,'x-name',xlabel,g.x+g.w,g.y+g.h+91,{align:'right',color:C.textDim});
    if(ylabel)H.label(ctx,o,'y-name',ylabel,g.x,g.y-24,{color:C.textDim});
  },C.blueLt);
  H.logX=(hz,x=180,w=1020)=>x+Math.log10(hz/20)/3*w;
  H.db=ratio=>20*Math.log10(ratio);
  H.gain=db=>10**(db/20);
  H.lowpass=(hz,f0=1000,Q=Math.SQRT1_2)=>{
    const r=Math.max(0,H.num(hz))/H.clamp(f0,1000,20,20000),q=H.clamp(Q,Math.SQRT1_2,.5,3);
    return {magnitude:1/Math.hypot(1-r*r,r/q),phase:-Math.atan2(r/q,1-r*r)};
  };
  H.register=(name,api)=>{P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  EX.audioKit=H;
})();
