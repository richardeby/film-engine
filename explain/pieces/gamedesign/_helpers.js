/* EXPLAIN.gamedesignKit: private helpers for the game-design pack.
   Requires FLAT, film.js and parts.js. Local artboard 1280x720; identity V by
   default. Every paint has a semantic owner; children resolve their own build
   and highlight. No frame history, DOM, network, random outcomes or clipping. */
(function () {
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,P=E.parts,C=F.C,H={};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.options=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
  H.state=o=>{o=H.options(o);return Object.assign({},o,{p:H.unit(o.p),alpha:H.unit(o.alpha),t:H.num(o.t),labels: Array.isArray(o.labels) ? o.labels : o.labels !== false});};
  H.selected=(s,id)=>{const h=s.highlight;return h===id||Array.isArray(h)&&h.includes(id)?1:h&&typeof h==='object'?H.unit(h[id],0):0;};
  H.scope=(ctx,s,id,kind,fn)=>P.part(ctx,id,kind,()=>{const hot=P.hot(id,H.selected(s,id));return fn(H.unit(P.progress(s.p)),hot===true?1:H.unit(hot,0));});
  H.paint=(ctx,p,fn)=>{if(p<=0)return;ctx.save();try{ctx.globalAlpha*=F.ease.out(p);fn();}finally{ctx.restore();}};
  H.run=(ctx,V,o,fn)=>{const s=H.state(o),v=H.options(V);ctx.save();try{ctx.translate(H.num(v.ox),H.num(v.oy));const scale=H.num(v.s,1)>0?H.num(v.s,1):1;ctx.scale(scale,scale);ctx.globalAlpha*=s.alpha;ctx.lineCap='round';ctx.lineJoin='round';return fn(s);}finally{ctx.restore();}};
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text=(ctx,s,id,text,x,y,size=36,align='left',color=C.text)=>{
    H.scope(ctx,s,id,'label',(p,h)=>H.paint(ctx,p,()=>String(text).split('\n').forEach((line,i)=>F.text(ctx,line,x,y+i*44,{size,align,color:F.mixHex(color,C.coral,h),weight:500}))));
  };
  H.heading=(ctx,s,title,note)=>{
    H.annotation(ctx,s,'title',title,56,72,48);
    if(note)H.annotation(ctx,s,'note',note,56,676,36,'left',C.textDim);
  };
  H.subtitle=(ctx,s,text)=>H.annotation(ctx,s,'subtitle',text,56,126,36,'left',C.textDim);
  H.rect=(ctx,x,y,w,h,color)=>{ctx.fillStyle=F.rgba(color,.19);ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fill();ctx.strokeStyle=F.rgba(color,.8);ctx.lineWidth=2;ctx.stroke();};
  H.card=(ctx,s,id,x,y,w,h,title,body,color=C.teal)=>H.scope(ctx,s,id,'card',(p,hot)=>{
    H.paint(ctx,p,()=>H.rect(ctx,x,y,w,h,F.mixHex(color,C.coral,hot)));
    H.text(ctx,s,'name',title,x+w/2,y+48,38,'center');
    if(body)H.text(ctx,s,'detail',body,x+w/2,y+103,36,'center',C.textDim);
  });
  H.stroke=(ctx,pts,p,color=C.blueLt,width=4,dash=[])=>H.paint(ctx,p,()=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,F.ease.out(p)));ctx.stroke();
  });
  H.line=(ctx,s,id,pts,color=C.blueLt,width=4,dash=[])=>H.scope(ctx,s,id,'edge',(p,h)=>H.stroke(ctx,pts,p,F.mixHex(color,C.coral,h),width,dash));
  H.dot=(ctx,x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();};
  H.edge=(ctx,s,id,pts,color=C.tealLt,signal=true)=>H.scope(ctx,s,id,'edge',(p,h)=>{
    H.paint(ctx,p,()=>F.arrow(ctx,pts,F.ease.out(p),{color:F.mixHex(color,C.coral,h),width:4,head:10,smooth:false}));
    if(signal)H.scope(ctx,s,'signal','mark',(q,k)=>H.paint(ctx,q,()=>{
      const point=F.at(F.poly(pts),F.mod(s.t*.16,1)*F.ease.out(q));
      H.dot(ctx,point[0],point[1],6,F.mixHex(C.amber,C.coral,k));
    }));
  });
  H.marker=(ctx,s,id,x,y,color=C.amber)=>H.scope(ctx,s,id,'mark',(p,h)=>H.paint(ctx,p,()=>{
    H.dot(ctx,x,y,9,F.mixHex(color,C.coral,h));ctx.strokeStyle=F.rgba(color,.35+.15*Math.sin(s.t*2));ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,16,0,F.TAU);ctx.stroke();
  }));
  H.invalid=(ctx,s,message)=>{H.annotation(ctx,s,'error',message,80,315,36,'left',C.coral);H.annotation(ctx,s,'error-note','No quantitative diagram drawn.',80,370);return {error:message};};
  H.register=(name,api)=>{if(!name.startsWith('gamedesign')||E[name])throw Error('Duplicate or invalid game-design export: '+name);P.attach(api,name,2);E[name]=api;E.pieces[name]=api;};
  E.gamedesignKit=H;
})();
