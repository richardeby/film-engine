/* Algorithms pack helpers: EXPLAIN.algoKit. Requires FLAT, film and parts.
   Local design: 1280x720; V={ox:0,oy:0,s:1}. Common options are p=1,
   t=0 seconds, step (overrides t; one event/second), labels=true, alpha=1,
   highlight (local semantic ID), and the standard parts/only/except controls.
   Pure synchronous drawing. No other pack dependencies or shared mutations. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, P = EX.parts, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.begin = (ctx, V, options) => {
    const o = Object.assign({p:1,t:0,labels:true,alpha:1}, options || {});
    o.p = H.unit(o.p); o.t = H.num(o.t); V = V || {};
    ctx.save(); ctx.translate(H.num(V.ox), H.num(V.oy));
    const s = Math.max(.001, Math.min(100, H.num(V.s, 1)));
    ctx.scale(s,s); ctx.globalAlpha *= H.unit(o.alpha);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return o;
  };
  H.register = (name, api) => { P.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  H.group = (ctx,id,fn,kind='group') => P.part(ctx,id,kind,fn);
  H.q = (o,i=0,n=1) => H.unit(P.progress(F.stagger(o.p,i,n,.45)));
  H.hot = (o,id,active=false) => H.unit(P.hot(null,o.highlight === id ? 1 : active ? 1 : 0),0);
  H.paint = (ctx,o,id,fn,i=0,n=1) => {
    const q=H.q(o,i,n), hot=H.hot(o,id);
    ctx.save(); try { ctx.globalAlpha *= F.ease.out(q); fn(q,hot); } finally { ctx.restore(); }
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text = (ctx,o,id,text,x,y,extra={}) => {
    P.part(ctx,id,extra.kind || 'label',()=>H.paint(ctx,o,id,(_q,hot)=>
      F.text(ctx,String(text),x,y,Object.assign({size:36},extra,{color:hot?C.coral:(extra.color||C.text)}))));
  };
  H.title = (ctx,o,title,sub) => {
    H.annotation(ctx,o,'title',title,48,64,{size:44,kind:'title'});
    if(sub) H.annotation(ctx,o,'subtitle',sub,48,112,{color:C.textDim});
  };
  H.note = (ctx,o,text) => H.annotation(ctx,o,'note',text,48,686,{color:C.textDim});
  H.box = (ctx,x,y,w,h,color,outline) => {
    ctx.fillStyle=color; ctx.beginPath(); F.rrect(ctx,x,y,w,h,14); ctx.fill();
    if(outline){ctx.strokeStyle=outline;ctx.lineWidth=3;ctx.stroke();}
  };
  H.card = (ctx,o,id,x,y,w,h,lines,color=C.tealDk,active=false) => {
    P.part(ctx,id,'card',()=>{
      H.paint(ctx,o,id,()=>H.box(ctx,x-w/2,y-h/2,w,h,color,H.hot(o,id,active)?C.coral:null));
      lines.forEach((line,i)=>H.text(ctx,o,'line-'+i,line,x,y+12+(i-(lines.length-1)/2)*42,{align:'center'}));
    });
  };
  H.node = (ctx,o,id,x,y,label,color=C.tealDk,active=false,r=34) => {
    P.part(ctx,id,'node',()=>{
      H.paint(ctx,o,id,()=>{
        ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();
        if(H.hot(o,id,active)){ctx.strokeStyle=C.coral;ctx.lineWidth=4;ctx.stroke();}
      });
      H.text(ctx,o,'label',label,x,y+12,{align:'center'});
    });
  };
  H.edge = (ctx,o,id,a,b,options={}) => {
    P.part(ctx,id,'edge',()=>{
      const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,pad=options.pad===undefined?36:options.pad;
      const pts=[[a[0]+dx/d*pad,a[1]+dy/d*pad],[b[0]-dx/d*pad,b[1]-dy/d*pad]];
      H.paint(ctx,o,id,q=>{
        const color=H.hot(o,id,options.active)?C.coral:options.color||C.blueLt;
        if(options.arrow) F.arrow(ctx,pts,F.ease.out(q),{color,width:4,head:10,smooth:false});
        else {ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,F.ease.out(q)));ctx.stroke();}
      });
      if(options.label!==undefined) {
        const x=(a[0]+b[0])/2+(options.lx||0),y=(a[1]+b[1])/2+(options.ly||0);
        P.part(ctx,'weight','label',()=>{
          H.paint(ctx,o,'weight',()=>{H.box(ctx,x-26,y-26,52,52,C.navy);F.text(ctx,String(options.label),x,y+12,{size:36,align:'center',color:C.amberCore});});
        });
      }
    });
  };
  H.sample = (trace,o) => {
    const c=F.clamp(H.num(o.step,Math.max(0,o.t)),0,trace.length-1),i=Math.floor(c);
    return {state:trace[i],next:trace[Math.min(i+1,trace.length-1)],index:i,u:F.ease.inOut(c-i)};
  };
  H.copy = x => JSON.parse(JSON.stringify(x));
  H.error = (ctx,o,error) => {H.title(ctx,o,'Check algorithm input','No example result is substituted.');H.annotation(ctx,o,'error',error,60,330,{color:C.coral});};
  H.ints = (a,min,max,nlo,nhi) => Array.isArray(a)&&a.length>=nlo&&a.length<=nhi&&a.every(v=>Number.isInteger(v)&&v>=min&&v<=max);
  EX.algoKit=H;
})();
