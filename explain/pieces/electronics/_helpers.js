/* Electronics pack helpers, EXPLAIN.electronicsKit. Requires FLAT, film, parts.
   Design coordinates: 1280x720; V={ox:0,oy:0,s:1} maps geometry AND type.
   Common options: p:1 (build only), t:0 seconds, alpha:1, labels:true,
   highlight: exact part ID | ID[] | {ID:0..1}, plus native parts/only/except.
   No cross-pack dependencies, external assets, simulation state or load-time paint.
   Every scope resolves progress locally; a child can build with its parent at 0.
   Semantic resistor band colours are the only extra colours (not kit accents).
   Helpers are drawing primitives, not registered teaching pieces. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.highlightAmount=v=>v===true?1:v===false?0:H.unit(v,0);
  H.fmt=(v,n=2)=>Number(v.toFixed(n)).toString();
  H.options=o=>({...o,p:H.unit(o&&o.p),t:H.num(o&&o.t),alpha:H.unit(o&&o.alpha),labels: o && Array.isArray(o.labels) ? o.labels : !o || o.labels !== false});
  H.hit=(o,id)=>typeof o.highlight==='string'?+(o.highlight===id):Array.isArray(o.highlight)?+o.highlight.includes(id):H.highlightAmount(o.highlight&&o.highlight[id]);
  H.stage=(ctx,V,options,fn)=>{
    const o=H.options(options);V=V||{};
    ctx.save();
    try {
      o.paintAlpha=ctx.globalAlpha*o.alpha;
      ctx.translate(H.num(V.ox),H.num(V.oy));
      const s=H.num(V.s,1)>0?H.num(V.s,1):1;ctx.scale(s,s);
      ctx.lineCap='round';ctx.lineJoin='round';
      return fn(o);
    } finally {ctx.restore();}
  };
  H.part=(ctx,o,id,kind,fn)=>P.part(ctx,id,kind,()=>{
    ctx.save();
    try {
      const q=H.unit(P.progress(o.p));
      // Reset SOURCE build alpha per scope; native ancestral alpha still composes.
      // Never gate the callback: independently built descendants remain reachable.
      ctx.globalAlpha=o.paintAlpha*F.ease.out(q);
      return fn(q,base=>F.mixHex(base,C.coral,H.highlightAmount(P.hot(id,H.hit(o,id)))));
    } finally {ctx.restore();}
  });
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text=(ctx,o,id,text,x,y,extra={})=>H.part(ctx,o,id,'label',(_,col)=>{
    F.text(ctx,String(text),x,y,{size:36,...extra,color:col(extra.color||C.text)});
  });
  H.title=(ctx,o,title,sub)=>H.part(ctx,o,'title','title',()=>{
    H.annotation(ctx,o,'heading',title,56,64,{size:46});
    H.annotation(ctx,o,'subtitle',sub,56,113,{color:C.textDim});
  });
  H.note=(ctx,o,text)=>H.part(ctx,o,'note','label',()=>{
    // Two explicit baselines, preserving the 36 px minimum instead of shrinking.
    const lines=[];let rest=text;
    while(rest.length>58){const space=rest.lastIndexOf(' ',58),cut=space>0?space:58;lines.push(rest.slice(0,cut));rest=rest.slice(space>0?cut+1:cut);}
    lines.push(rest);lines.forEach((s,i)=>H.annotation(ctx,o,'line-'+i,s,56,lines.length===1?682:650+i*44,{color:C.textDim}));
  });
  H.box=(ctx,x,y,w,h,color=C.tealDk,r=14)=>{
    ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();
  };
  H.line=(ctx,pts,color=C.blueLt,width=5,dash=[])=>{
    ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,pts);ctx.stroke();ctx.restore();
  };
  H.dot=(ctx,x,y,r=6,color=C.tealLt)=>{
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,F.TAU);ctx.fill();
  };
  H.poly=(ctx,pts,color)=>{ctx.fillStyle=color;ctx.beginPath();F.line(ctx,pts);ctx.closePath();ctx.fill();};
  H.arrow=(ctx,pts,color=C.amber,q=1)=>F.arrow(ctx,pts,q,{color,width:4,head:10,smooth:false});
  H.flow=(ctx,pts,t,on=true)=>{
    if(!on)return;
    const a=F.at(F.poly(pts),F.mod(t*.22,1));H.dot(ctx,a[0],a[1],7,C.amber);
  };
  H.wire=(ctx,o,id,pts,on=false)=>H.part(ctx,o,id,'edge',(q,col)=>{
    H.line(ctx,F.sub(F.poly(pts),0,q),col(C.tealLt));H.flow(ctx,pts,o.t,on&&q===1);
  });
  // IEC rectangular resistor; terminals at x +/- 90.
  H.resistor=(ctx,x,y,col=C.tealLt)=>{
    H.line(ctx,[[x-90,y],[x-45,y]],col);H.line(ctx,[[x+45,y],[x+90,y]],col);
    H.line(ctx,[[x-45,y-22],[x+45,y-22],[x+45,y+22],[x-45,y+22],[x-45,y-22]],col,4);
  };
  // Single cell symbol, positive above negative. Terminals y +/- 65.
  H.cell=(ctx,x,y,col=C.blueLt)=>{
    H.line(ctx,[[x,y-65],[x,y-13]],col);H.line(ctx,[[x-32,y-13],[x+32,y-13]],col,6);
    H.line(ctx,[[x-18,y+13],[x+18,y+13]],col,6);H.line(ctx,[[x,y+13],[x,y+65]],col);
  };
  // Diode triangle points to cathode BAR (right). LED arrows point OUT.
  H.diode=(ctx,x,y,col=C.tealLt,led=false)=>{
    H.line(ctx,[[x-90,y],[x-30,y]],col);H.line(ctx,[[x+30,y],[x+90,y]],col);
    H.line(ctx,[[x-30,y-30],[x+30,y],[x-30,y+30],[x-30,y-30]],col,4);
    H.line(ctx,[[x+30,y-33],[x+30,y+33]],col,5);
    if(led){H.arrow(ctx,[[x+4,y-48],[x+34,y-78]],C.amber);H.arrow(ctx,[[x+42,y-42],[x+72,y-72]],C.amber);}
  };
  H.capacitor=(ctx,x,y,col=C.tealLt)=>{
    H.line(ctx,[[x-90,y],[x-14,y]],col);H.line(ctx,[[x+14,y],[x+90,y]],col);
    H.line(ctx,[[x-14,y-42],[x-14,y+42]],col,6);H.line(ctx,[[x+14,y-42],[x+14,y+42]],col,6);
  };
  H.ground=(ctx,x,y,col=C.blueLt)=>{
    H.line(ctx,[[x,y],[x,y+18]],col);[48,30,12].forEach((w,i)=>H.line(ctx,[[x-w/2,y+18+i*12],[x+w/2,y+18+i*12]],col,4));
  };
  H.annotationPart=(...args)=>{if(args[1].labels===false)return;return H.part(...args);};
  H.notice=(ctx,o,error)=>H.annotationPart(ctx,o,'invalid-input','card',()=>{
    H.box(ctx,56,210,1168,230,C.indigo);H.text(ctx,o,'heading','Check the example inputs',84,270,{color:C.coral});
    H.text(ctx,o,'reason',error,84,330);H.text(ctx,o,'scope','Use the documented low-voltage ranges.',84,390);
  });
  H.register=(name,api)=>{
    if(EX[name])throw Error('Duplicate electronics name: '+name);
    P.attach(api,name);const attached=api.draw;
    // Resolve exact full IDs through the native hierarchy before run/capture.
    // Explicit native part settings take precedence over shorthand highlights.
    api.draw=function(ctx,V,o={}){
      if(!o||!o.highlight)return attached(ctx,V,o||{});
      const h=typeof o.highlight==='string'?{[o.highlight]:1}:Array.isArray(o.highlight)?Object.fromEntries(o.highlight.map(id=>[id,1])):o.highlight;
      const parts={...o.parts};for(const [id,value] of Object.entries(h))parts[id]={highlight:H.highlightAmount(value),...parts[id]};
      return attached(ctx,V,{...o,parts});
    };
    EX[name]=api;EX.pieces[name]=api;
  };
  EX.electronicsKit=H;
})();
