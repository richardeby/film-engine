/* Startup pack: EXPLAIN.startupKit. Requires FLAT, film.js and parts.js.
   Local design space 1280x720, V={ox,oy,s}; no piece paints a background.
   Shared draw options: p:1, t:0 seconds, alpha:1, labels:true, highlight:null,
   parts/only/except per PARTS.md. Highlight accepts an exact ID or ID array.
   All painting has a semantic owner. Child progress is resolved before paint;
   an unbuilt parent never prevents an independently built child from drawing.
   Motion is presentation only unless an asset documents a separate state.
   No cross-pack dependencies, globals beyond EXPLAIN.startup*, or I/O. */
(function () {
  'use strict';
  const E = window.EXPLAIN, F = window.FLAT, P = E.parts, C = F.C, H = {}, K=E.kit;
  H.dim={color:C.textDim};
  H.amber={color:C.amberCore};
  H.muted={color:C.textDim,weight:400};
  // Shared formatting data; all callers use EXPLAIN.kit directly.
  H.fmt={style:'locale',digits:0};
  H.fmt1={...H.fmt,digits:1};
  H.money={style:'locale',digits:2,prefix:'$'};
  // not in EXPLAIN.kit: model rules.
  H.valid = (x, a, b) => Number.isFinite(x) && x >= a && x <= b;
  H.bad = error => ({ok:false, error});
  H.value = (o, key, fallback) => o[key] === undefined ? fallback : o[key];
  // not in EXPLAIN.kit: duration thresholds.
  H.duration = x => x > 9999 || (x > 0 && x < .1) ? x.toExponential(2) : K.format(x,H.fmt1);
  // not in EXPLAIN.kit: rejects incomplete views.
  H.stage=(ctx,V,o,fn)=>{
    const S=K.state(o,{labels:'boolean'});
    if(typeof S.highlight!=='string'&&!Array.isArray(S.highlight))S.highlight=null;
    return K.view(ctx,{view:V,alpha:S.alpha,scaleMin:0,
      skip:V&&(![V.ox,V.oy,V.s].every(Number.isFinite)||V.s<=0)},()=>fn(S));
  };
  // not in EXPLAIN.kit: callback state.
  H.part = (ctx, S, id, kind, fn, i = 0, n = 1) => K.scope(ctx,{id,kind},() => {
    const q = K.progress(S.p,{i,n,spread:.35});
    const hot = +K.hot(S.highlight,{id});
    ctx.save(); try { fn(q,hot); } finally { ctx.restore(); }
  });
  // not in EXPLAIN.kit: kept exactly as before because tools/motion/runtime/explain/pieces/startup/survival.js calls these.
  H.paint = (ctx, q, fn) => { if(q <= 0)return; ctx.save(); try {ctx.globalAlpha *= F.ease.out(q);fn();} finally {ctx.restore();} };
  H.ink = (color, hot) => hot > 0 ? F.mixHex(color,C.coral,hot) : color;
  H.text = (ctx,S,id,text,x,y,q = S.p,o = {}) => K.scope(ctx,{id,kind:'label',label:String(text)},() => {
    const p=P.progress(q),hot=+K.hot(S.highlight,{id});
    K.text(ctx,{text:String(text),x,y,p,...o,color:H.ink(o.color||C.text,hot)});
  });
  H.lines = (ctx,S,id,lines,x,y,q,extra = {}) => lines.forEach((line,i)=>H.text(ctx,S,id+'-'+(i+1),line,x,y+i*44,q,extra));
  // not in EXPLAIN.kit: paired scoped headings/notes.
  H.heading = (ctx,S,title,subtitle) => { if (S.labels === false) return ; return H.part(ctx,S,'title','title',q=>{
    H.text(ctx,S,'name',title,56,65,q,{size:48});
    if(subtitle)H.text(ctx,S,'subtitle',subtitle,56,117,q,H.muted);
  }); };
  H.note = (ctx,S,lines) => { if (S.labels === false) return ; return H.part(ctx,S,'note','legend',q=>H.lines(ctx,S,'line',lines,56,638,q,H.muted)); };
  // not in EXPLAIN.kit: raw canvas order.
  H.panel = (ctx,x,y,w,h,color,q,hot = 0,t = 0) => H.paint(ctx,q,()=>{
    ctx.fillStyle=F.rgba(C.ink,.78);ctx.beginPath();F.rrect(ctx,x,y,w,h,20);ctx.fill();
    ctx.fillStyle=H.ink(color,hot);ctx.beginPath();F.rrect(ctx,x,y,w,7,3);ctx.fill();
    if(hot>0){ctx.strokeStyle=F.rgba(C.coral,.7+.2*Math.sin(t*2));ctx.lineWidth=3;ctx.beginPath();F.rrect(ctx,x,y,w,h,20);ctx.stroke();}
  });
  H.rect = (ctx,x,y,w,h,color,q=1) => H.paint(ctx,q,()=>{if(w>0&&h>0){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}});
  H.line = (ctx,pts,color,q=1,width=3,dash=[]) => K.paint(ctx,{p:q},()=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();
  });
  H.dot = (ctx,x,y,r,color,q=1) => K.paint(ctx,{p:q},()=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();});
  // not in EXPLAIN.kit: travelling markers/errors.
  H.arrow = (ctx,S,id,pts,color=C.amber) => H.part(ctx,S,id,'edge',(q,h)=>{
    const c=H.ink(color,h);F.arrow(ctx,pts,F.ease.out(q),{color:c,width:4,head:11,smooth:false});
    // A marker traces a conceptual relationship; it is not a measured rate.
    if(q>=1){const a=F.at(F.poly(pts),F.mod(S.t*.18,1));H.dot(ctx,a[0],a[1],5,c);}
  });
  H.error = (ctx,S,error) => { if (S.labels === false) return ; return H.part(ctx,S,'input-error','card',(q,h)=>{
    H.panel(ctx,56,210,1168,280,C.coral,q,h,S.t);
    H.text(ctx,S,'heading','Check the teaching inputs',84,280,q,{size:42,color:C.coral});
    H.lines(ctx,S,'reason',Array.isArray(error)?error:[error],84,346,q);
  }); };
  E.startupKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
