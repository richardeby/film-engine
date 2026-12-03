/* Survival pack helpers: EXPLAIN.survivalKit. FLAT palette, fonts and paths.
   Design coordinates 1280x720; V={ox:0,oy:0,s:1}. No background or DOM.
   Common options: p:1, t:0 seconds, alpha:1, labels:true,
   highlight:string|array|{id:0..1}, parts/only/except per PARTS.md.
   Groups do not impose source fades on children: every paint and label resolves
   progress/highlight inside its own scope, allowing a deep child at root p=0.
   No wall clock, random state, downloads or external mutation. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, P = EX.parts, C = F.C, H = {};
  H.num = (x, d = 0) => Number.isFinite(x) ? x : d;
  H.unit = (x, d = 1) => F.clamp(H.num(x, d));
  H.draw = (ctx, V, o, fn) => {
    const q = Object.assign({}, o, {p:H.unit(o.p), t:H.num(o.t), labels:o.labels !== false});
    const s = H.num(V && V.s, 1); if (s <= 0) return;
    ctx.save();
    try {
      ctx.translate(H.num(V && V.ox), H.num(V && V.oy)); ctx.scale(s, s);
      ctx.globalAlpha *= H.unit(o.alpha); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      return fn(q);
    } finally { ctx.restore(); }
  };
  H.group = (ctx, id, fn, kind = 'group') => P.part(ctx, id, kind, fn);
  H.color = (o, id, base) => {
    const h = o.highlight;
    const native = typeof h === 'string' ? +(h === id) : Array.isArray(h) ? +h.includes(id) : H.unit(h && h[id], 0);
    return F.mixHex(base, C.coral, H.unit(P.hot(id, native), 0));
  };
  H.paint = (ctx, o, id, fn, kind = 'region') => P.part(ctx, id, kind, () => {
    const p = H.unit(P.progress(o.p));
    ctx.save();
    try { ctx.globalAlpha *= F.ease.out(p); fn(p); } finally { ctx.restore(); }
  });
  H.text = (ctx, o, id, value, x, y, extra = {}) => {
    if (!o.labels) return;
    P.part(ctx, id, extra.kind || 'label', () => F.label(ctx, String(value), x, y,
      H.unit(P.progress(o.p)), Object.assign({size:36, shadow:false}, extra,
        {color:H.color(o, id, extra.color || C.text)})), String(value));
  };
  H.header = (ctx, o, title, sub) => {
    H.text(ctx,o,'title',title,48,64,{size:44,kind:'title'});
    if (sub) H.text(ctx,o,'subtitle',sub,48,112,{color:C.textDim});
  };
  H.footer = (ctx, o, lines) => H.group(ctx,'notes',() => lines.forEach((line,i) =>
    H.text(ctx,o,'line-'+i,line,48,650+i*44,{color:C.textDim})));
  H.guide = (ctx,o,id,title,lines,y=210) => H.group(ctx,id,() => {
    H.text(ctx,o,'heading',title,690,y,{color:C.tealLt});
    lines.forEach((line,i) => H.text(ctx,o,'step-'+i,line,690,y+54+i*44));
  });
  H.box = (ctx,x,y,w,h,c,r=16) => { ctx.fillStyle=c;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill(); };
  H.poly = (ctx,pts,c) => { ctx.fillStyle=c;ctx.beginPath();F.line(ctx,pts);ctx.closePath();ctx.fill(); };
  H.line = (ctx,pts,c=C.blueLt,w=4,dash=[]) => {
    ctx.save();try {ctx.strokeStyle=c;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();} finally {ctx.restore();}
  };
  H.dot = (ctx,x,y,r,c) => {ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,F.TAU);ctx.fill();};
  H.ellipse = (ctx,x,y,rx,ry,c) => {ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,F.TAU);ctx.fill();};
  H.arrow = (ctx,pts,p=1,c=C.amber) => F.arrow(ctx,pts,p,{color:c,width:4,head:12,smooth:false});
  H.sun = (ctx,o,x,y) => H.group(ctx,'sun',() => {
    H.paint(ctx,o,'disc',() => H.dot(ctx,x,y,34,H.color(o,'sun',C.amber)),'mark');
    H.paint(ctx,o,'rays',() => {for(let i=0;i<8;i++) {const a=i*F.TAU/8;
      H.line(ctx,[[x+44*Math.cos(a),y+44*Math.sin(a)],[x+58*Math.cos(a),y+58*Math.sin(a)]],C.amber,4);}},'mark');
  });
  H.flow = (ctx,o,id,pts,c=C.amber) => H.paint(ctx,o,id,p => {
    H.arrow(ctx,pts,F.ease.out(p),H.color(o,id,c));
    const path=F.poly(pts),u=F.mod(o.t*.16,1);
    if(path.len && u<=F.ease.out(p)){const a=F.at(path,u);H.dot(ctx,a[0],a[1],6,c);}
  },'edge');
  H.water = (ctx,x,y,w,h) => {H.box(ctx,x,y,w,h,C.blue,12);for(let i=0;i<3;i++)H.line(ctx,[[x+14,y+15+i*22],[x+w-14,y+15+i*22]],C.blueLt,3);};
  H.flame = (ctx,x,y,t,size=1) => {
    const k=4*Math.sin(t*4);
    H.poly(ctx,[[x-40*size,y],[x-48*size,y-38*size],[x-22*size,y-72*size],[x-16*size,y-40*size],
      [x+(4+k)*size,y-115*size],[x+38*size,y-62*size],[x+43*size,y-24*size],[x+26*size,y]],C.amber);
    H.poly(ctx,[[x-16*size,y],[x-22*size,y-28*size],[x+3*size,y-64*size],[x+21*size,y-20*size],[x+16*size,y]],C.amberCore);
  };
  H.register = (name,api) => {
    if(!name.startsWith('survival') || EX[name]) throw Error('Survival registration collision: '+name);
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;
  };
  EX.survivalKit=H;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.text(...args);
  };
})();
