/* Black-holes pack helpers. EXPLAIN.blackholesKit, requires FLAT, film, parts.
   Local plate 1280x720; V={ox:0,oy:0,s:1}. No ground or persistent state.
   stage, group, part, text, heading, note, ellipse, line, arrow, polygon, register.
   Common options p=1, t=0, alpha=1, labels=true, title=true, highlight=0.
   highlight accepts a local part id, strength, or local-id strength map;
   exact hierarchical overrides use parts[id].highlight. Parts always own paint. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,K={};
  K.num=(v,d=0,lo=-1e8,hi=1e8)=>Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d;
  K.unit=(v,d=0)=>K.num(v,d,0,1);
  K.phase=(s,d=8)=>K.unit(s.phase,K.unit(s.t/d));
  K.stage=(ctx,V,o,fn)=>{
    o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
    const s=Object.assign({},o,{p:K.unit(o.p,1),t:K.num(o.t),alpha:K.unit(o.alpha,1),labels:o.labels!==false});
    ctx.save();try{ctx.translate(K.num(V.ox),K.num(V.oy));const z=K.num(V.s,1,.01,100);ctx.scale(z,z);
      ctx.globalAlpha*=s.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(s);
    }finally{ctx.restore();}
  };
  K.strength=(s,id)=>typeof s.highlight==='string'?+(s.highlight===id):
    typeof s.highlight==='number'?K.unit(s.highlight):K.unit(s.highlight&&s.highlight[id]);
  K.group=(ctx,s,id,fn,kind='group')=>P.part(ctx,id,kind,()=>{
    const h=P.hot(id,K.strength(s,id));fn(h?Object.assign({},s,{highlight:h}):s);
  });
  K.part=(ctx,s,id,kind,fn)=>P.part(ctx,id,kind,()=>{
    if (!s.labels && (id === 'leader' || id === 'pointer')) return;
    const q=K.unit(P.progress(s.p)),h=K.unit(P.hot(id,K.strength(s,id)));
    ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn(q,h);}finally{ctx.restore();}
  });
  K.text=(ctx,s,id,str,x,y,opt={})=>K.part(ctx,s,id,'label',(q,h)=>{
    if(s.labels) F.text(ctx,String(str),x,y,{size:opt.size||36,align:opt.align||'left',weight:opt.weight||600,color:h?C.coral:(opt.color||C.text)});
  });
  // Content (values, axes, node names and keys) survives annotation suppression.
  K.content = (ctx, state, ...args) => K.text(ctx, state.labels ? state : Object.assign({}, state, { labels: true }), ...args);
  K.heading=(ctx,s,title,sub)=>K.group(ctx,s,'heading',a=>{
    if(s.title===false)return;K.text(ctx,a,'title',title,56,62,{size:44});
    if(sub)K.text(ctx,a,'subtitle',sub,56,112,{color:C.textDim});
  },'title');
  K.note=(ctx,s,str,y=681)=>K.text(ctx,s,y===681?'model-note':'model-note-'+y,str,56,y,{color:C.textDim});
  K.ellipse=(ctx,x,y,rx,ry,fill,stroke,w=3)=>{ctx.beginPath();ctx.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,F.TAU);
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke();}};
  K.line=(ctx,pts,color=C.blueLt,w=3,p=1,dash=[])=>{ctx.save();ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,K.unit(p,1)));ctx.stroke();ctx.restore();};
  K.arrow=(ctx,pts,color=C.amber,p=1,w=4)=>F.arrow(ctx,pts,p,{color,width:w,smooth:false,head:11});
  K.polygon=(ctx,pts,fill,stroke,w=3)=>{ctx.beginPath();F.line(ctx,pts);ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke();}};
  K.register=(name,api)=>{if(!name.startsWith('blackholes')||EX[name]||EX.pieces[name])throw Error('Duplicate/invalid blackholes export: '+name);
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  if(EX.blackholesKit)throw Error('Duplicate blackholesKit');EX.blackholesKit=K;
})();
