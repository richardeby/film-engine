/* Coding asset pack helpers. Load after FLAT/film and before code/*.js.
   All pieces: EXPLAIN.<name>.draw(ctx, V, {p:1,t:0,labels:true,highlight:[]}).
   V defaults to {ox:0,oy:0,s:1}; local coordinates are a 1280x720 design frame.
   No ground is painted: the host scene owns FLAT.ground. No retained frame state.
   Text is >=36 design px. Supply short labels; overlong text is ellipsized.
   register() also registers EXPLAIN.pieces.<name>. Invalid links are skipped.
   Palette convention: coral=fail/risk, tealLt=pass, amber=active, blueLt=waiting.
   These are symbolic statuses, never measured real-world data. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.list = (v, fallback, cap = 20) => (Array.isArray(v) ? v : fallback).filter(x => x && typeof x === 'object').slice(0, cap);
  H.str = (v, fallback = '') => v == null ? fallback : String(v);
  H.hot = (o, id) => Array.isArray(o.highlight) ? o.highlight.includes(id) : o.highlight === id;
  H.part = (o, i, n) => F.stagger(o.p, i, n, 0.48);
  H.register = (name, painter, api = {}) => {
    const piece = Object.assign({}, api, { draw(ctx, V, options) {
      const o = Object.assign({}, options || {});
      o.p = window.EXPLAIN.parts.progress(H.unit(window.EXPLAIN.parts.progress(o.p))); o.t = H.num(o.t, 0); o.alpha = H.unit(o.alpha);
      if (!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(o.p)) || !o.alpha) return;
      V = V || {}; const s = H.num(V.s, 1); if (s <= 0) return;
      ctx.save();
      try {
        ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0)); ctx.scale(s, s);
        ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        painter(ctx, o);
      } finally { ctx.restore(); }
    }});
    window.EXPLAIN.parts.attach(piece,name); EX[name] = piece; EX.pieces[name] = piece;
    return piece;
  };
  H.pop = (ctx, x, y, p, fn) => { p=window.EXPLAIN.parts.progress(window.EXPLAIN.parts.build(p));
    if (p <= 0) return;
    const k = 0.9 + 0.1 * F.ease.back(p, 1.25);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y + 10 * (1 - F.ease.back(p))); ctx.scale(k, k); ctx.translate(-x, -y);
    try { fn(); } finally { ctx.restore(); }
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[4].labels === false) return; return H.text(...args); };
  H.text = (ctx, value, x, y, o, opts = {}) => {
    const size = opts.size || 36, max = opts.max || 1160;
    let text = H.str(value); ctx.save(); ctx.font = F.font(size, opts.weight || 600);
    if (ctx.measureText(text).width > max) {
      while (text.length && ctx.measureText(text + '...').width > max) text = text.slice(0, -1);
      text += '...';
    }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, text, x, y, window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(opts.p) === undefined ? window.EXPLAIN.parts.progress(o.p) : window.EXPLAIN.parts.progress(opts.p)),
      {size, color: opts.color || C.text, align: opts.align || 'left', weight: opts.weight || 600, shadow: false})));
    ctx.restore();
  };
  H.title = (ctx, o, title, subtitle) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, o.title === undefined ? title : o.title, 60, 68, o, {size:44,p:F.seg(window.EXPLAIN.parts.progress(o.p),0,0.5)})));
    if (subtitle) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, subtitle, 60, 120, o, {color:C.textDim,p:F.seg(window.EXPLAIN.parts.progress(o.p),0.1,0.7)})));
  };
  H.note = (ctx, o, a, b) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, a, 60, 634, o, {color:C.textDim,p:F.seg(window.EXPLAIN.parts.progress(o.p),0.25,1)})));
    if (b) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, b, 60, 684, o, {color:C.textDim,p:F.seg(window.EXPLAIN.parts.progress(o.p),0.3,1)})));
  };
  H.box = (ctx, x, y, w, h, color = C.teal, hot = false) => {
    ctx.fillStyle = F.rgba(C.ink, 0.75); ctx.beginPath(); F.rrect(ctx,x,y,w,h,20); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.fillStyle = F.rgba(color,0.18); ctx.beginPath(); F.rrect(ctx,x,y,w,h,20); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.strokeStyle = F.rgba(hot ? C.amber : color, hot ? 1 : 0.7); ctx.lineWidth = hot ? 4 : 2;
    ctx.beginPath(); F.rrect(ctx,x,y,w,h,20); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
    for (let i=0;i<3;i++) { const _partC3664 = window.EXPLAIN.parts.begin(ctx, 'item-' + (i + 1), 'group', undefined); try { ctx.fillStyle=F.rgba(color,0.45+i*0.17); ctx.beginPath(); ctx.arc(x+20+i*13,y+18,3,0,F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); } finally { window.EXPLAIN.parts.end(_partC3664); } }
  };
  H.dot = (ctx,x,y,r,color,p=1) => { p=window.EXPLAIN.parts.progress(p);
    H.pop(ctx,x,y,p,()=>{ ctx.fillStyle=C.ink;ctx.beginPath();ctx.arc(x,y,r+5,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      ctx.fillStyle=F.rgba(C.text,0.4);ctx.beginPath();ctx.arc(x-r*0.25,y-r*0.3,r*0.25,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); });
  };
  H.link = (ctx, pts, p, o = {}) => { p=window.EXPLAIN.parts.progress(p);
    if (p<=0 || pts.length<2) return;
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,window.EXPLAIN.parts.progress(F.ease.out(p)),{color:o.color||C.blueLt,width:o.width||3,head:9,dash:o.dash,smooth:false,alpha:o.alpha===undefined?0.8:o.alpha})));
    if (o.active && p>0.85) window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx,F.poly(pts),F.mod(H.num(o.t,0)*0.35,1),0.16,C.amber,2.5,0.65)));
  };
  H.call = (ctx,o,x,y,lx,ly,text,sub,color=C.amber,side='right') => {
    if (o.labels===false) return;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx,{x,y,lx,ly,text,sub,color,side,p:F.seg(window.EXPLAIN.parts.progress(o.p),0.3,1),t:o.t,size:36,subSize:36})));
  };
  // A diagram name uses the callout's text position and reveal timing, without its decoration.
  H.plainName = (ctx, o) => {
    const p = o.p || 0, fade = 1 - F.ease.inOut(o.out || 0);
    if (p <= 0 || fade <= 0) return;
    const pt = F.seg(p, .42, 1), align = o.side === 'left' ? 'right' : 'left';
    if (pt <= 0) return;
    F.label(ctx, o.text, o.lx, o.ly, pt, { size: o.size || 42, weight: 600, align, alpha: fade });
    if (o.nameSub && o.sub) F.label(ctx, o.sub, o.lx, o.ly + 14 + (o.subSize || 36) + 8,
      o.subP !== undefined ? o.subP : F.seg(p, .6, 1),
      { size: o.subSize || 36, weight: 400, align, color: F.C.textDim, alpha: fade });
  };
  H.nameCall = (ctx,o,x,y,lx,ly,text,sub,color=C.amber,side='right') => {
    
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((o.labels === false ? H.plainName : F.callout)(ctx,{x,y,lx,ly,text,sub,color,side,p:F.seg(window.EXPLAIN.parts.progress(o.p),0.3,1),t:o.t,size:36,subSize:36})));
  };

  H.statusColor = s => s==='pass' ? C.tealLt : s==='fail' ? C.coral : s==='running' || s==='hold' ? C.amber : C.blueLt;
  H.status = (ctx,x,y,s,t=0,r=17) => {
    const color=H.statusColor(s);
    ctx.save();ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
    ctx.beginPath();
    if (s==='pass') {ctx.moveTo(x-r*.5,y);ctx.lineTo(x-r*.1,y+r*.4);ctx.lineTo(x+r*.55,y-r*.4);}
    else if(s==='fail') {ctx.moveTo(x-r*.4,y-r*.4);ctx.lineTo(x+r*.4,y+r*.4);ctx.moveTo(x+r*.4,y-r*.4);ctx.lineTo(x-r*.4,y+r*.4);}
    else if(s==='running') {const a=t*2;ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65);}
    else {ctx.moveTo(x-r*.22,y-r*.4);ctx.lineTo(x-r*.22,y+r*.4);ctx.moveTo(x+r*.22,y-r*.4);ctx.lineTo(x+r*.22,y+r*.4);}
    window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();
  };
  H.badge = (ctx,o,label,x,y,w,status='pass',p=window.EXPLAIN.parts.progress(o.p)) => (p=window.EXPLAIN.parts.progress(p), H.pop(ctx,x+w/2,y+30,p,()=>{
    window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,y,w,60,H.statusColor(status))));window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,x+30,y+32,status,o.t,14)));
    window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,x+30,y+32,18,25,F.mod(o.t/4,1),H.statusColor(status),1.5,0.28)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,label,x+58,y+43,o,{max:w-72,p:1})));
  }));
  H.points = (ctx,pts,color,p) => { p=window.EXPLAIN.parts.progress(p);
    if(p<=0 || pts.length<3)return;
    ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.fillStyle=color;ctx.beginPath();window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx,pts)));ctx.closePath();window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));ctx.restore();
  };
  EX.codeKit = H;
})();
