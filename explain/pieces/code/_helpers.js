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
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C;
  const H = {};
  // Shared option data; all behavior belongs to EXPLAIN.kit.
  H.captionPart={id:'caption',kind:'label',mode:"leaf"};
  H.stagger={i:2,n:3,spread:.48};

  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: ancestor label selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

// not in EXPLAIN.kit: object-list model constraints.
  H.list = (v, fallback, cap = 20) => (Array.isArray(v) ? v : fallback).filter(x => x && typeof x === 'object').slice(0, cap);
  
  // not in EXPLAIN.kit: raw selection before native resolution.
  H.hot = (o, id) => Array.isArray(o.highlight) ? o.highlight.includes(id) : o.highlight === id;

// not in EXPLAIN.kit: distinct rise, scale and opacity eases.
  H.pop = (ctx, x, y, p, fn) => { p=P.progress(P.build(p));
    if (p <= 0) return;
    const k = 0.9 + 0.1 * F.ease.back(p, 1.25);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y + 10 * (1 - F.ease.back(p))); ctx.scale(k, k); ctx.translate(-x, -y);
    try { fn(); } finally { ctx.restore(); }
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  // not in EXPLAIN.kit: gate before measured caption ownership.
  H.annotation = (...args) => { if (args[4].labels === false) return; return H.text(...args); };
  // not in EXPLAIN.kit: legacy saved-font ellipsis measurements.
  H.text = (ctx, value, x, y, o, opts = {}) => {
    const size = opts.size || 36, max = opts.max || 1160;
    let text = String(value??''); ctx.save(); ctx.font = F.font(size, opts.weight || 600);
    if (ctx.measureText(text).width > max) {
      while (text.length && ctx.measureText(text + '...').width > max) text = text.slice(0, -1);
      text += '...';
    }
    P.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text,x,y,p:P.progress(P.progress(opts.p) === undefined ? P.progress(o.p) : P.progress(opts.p)),shadow:true,size, color: opts.color || C.text, align: opts.align || 'left', weight: opts.weight || 600, shadow: false})));
    ctx.restore();
  };
  // not in EXPLAIN.kit: nested measured title captions.
  H.title = (ctx, o, title, subtitle) => {
    P.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, o.title === undefined ? title : o.title, 60, 68, o, {size:44,p:F.seg(P.progress(o.p),0,0.5)})));
    if (subtitle) P.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, subtitle, 60, 120, o, {color:C.textDim,p:F.seg(P.progress(o.p),0.1,0.7)})));
  };
  // not in EXPLAIN.kit: nested measured note captions.
  H.note = (ctx, o, a, b) => {
    P.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, a, 60, 634, o, {color:C.textDim,p:F.seg(P.progress(o.p),0.25,1)})));
    if (b) P.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, b, 60, 684, o, {color:C.textDim,p:F.seg(P.progress(o.p),0.3,1)})));
  };
  // not in EXPLAIN.kit: three surfaces and corner-light artwork.
  H.box = (ctx, x, y, w, h, color = C.teal, hot = false) => {
    ctx.fillStyle = F.rgba(C.ink, 0.75); ctx.beginPath(); F.rrect(ctx,x,y,w,h,20); P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.fillStyle = F.rgba(color,0.18); ctx.beginPath(); F.rrect(ctx,x,y,w,h,20); P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.strokeStyle = F.rgba(hot ? C.amber : color, hot ? 1 : 0.7); ctx.lineWidth = hot ? 4 : 2;
    ctx.beginPath(); F.rrect(ctx,x,y,w,h,20); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
    for (let i=0;i<3;i++) { const _partC3664 = P.begin(ctx, 'item-' + (i + 1), 'group', undefined); try { ctx.fillStyle=F.rgba(color,0.45+i*0.17); ctx.beginPath(); ctx.arc(x+20+i*13,y+18,3,0,F.TAU); P.leaf(ctx, "surface", 'mark', () => (ctx.fill())); } finally { P.end(_partC3664); } }
  };
  // not in EXPLAIN.kit: three-circle glossy artwork.
  H.dot = (ctx,x,y,r,color,p=1) => { p=P.progress(p);
    H.pop(ctx,x,y,p,()=>{ ctx.fillStyle=C.ink;ctx.beginPath();ctx.arc(x,y,r+5,0,F.TAU);P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      ctx.fillStyle=F.rgba(C.text,0.4);ctx.beginPath();ctx.arc(x-r*0.25,y-r*0.3,r*0.25,0,F.TAU);P.leaf(ctx, "surface", 'mark', () => (ctx.fill())); });
  };
  // not in EXPLAIN.kit: legacy arrow and timed spark.
  H.link = (ctx, pts, p, o = {}) => { p=P.progress(p);
    if (p<=0 || pts.length<2) return;
    P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,P.progress(F.ease.out(p)),{color:o.color||C.blueLt,width:o.width||3,head:9,dash:o.dash,smooth:false,alpha:o.alpha===undefined?0.8:o.alpha})));
    if (o.active && p>0.85) P.leaf(ctx, "spark", 'mark', () => (F.spark(ctx,F.poly(pts),F.mod(K.number(o.t)*0.35,1),0.16,C.amber,2.5,0.65)));
  };
  
  // A diagram name uses the callout's text position and reveal timing, without its decoration.

// not in EXPLAIN.kit: status palette.
  H.statusColor = s => s==='pass' ? C.tealLt : s==='fail' ? C.coral : s==='running' || s==='hold' ? C.amber : C.blueLt;
  // not in EXPLAIN.kit: status glyph artwork.
  H.status = (ctx,x,y,s,t=0,r=17) => {
    const color=H.statusColor(s);
    ctx.save();ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
    ctx.beginPath();
    if (s==='pass') {ctx.moveTo(x-r*.5,y);ctx.lineTo(x-r*.1,y+r*.4);ctx.lineTo(x+r*.55,y-r*.4);}
    else if(s==='fail') {ctx.moveTo(x-r*.4,y-r*.4);ctx.lineTo(x+r*.4,y+r*.4);ctx.moveTo(x+r*.4,y-r*.4);ctx.lineTo(x-r*.4,y+r*.4);}
    else if(s==='running') {const a=t*2;ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65);}
    else {ctx.moveTo(x-r*.22,y-r*.4);ctx.lineTo(x-r*.22,y+r*.4);ctx.moveTo(x+r*.22,y-r*.4);ctx.lineTo(x+r*.22,y+r*.4);}
    P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();
  };
  // not in EXPLAIN.kit: status glyph/ring/caption layout.
  H.badge = (ctx,o,label,x,y,w,status='pass',p=P.progress(o.p)) => (p=P.progress(p), H.pop(ctx,x+w/2,y+30,p,()=>{
    P.leaf(ctx, "box", 'card', () => (H.box(ctx,x,y,w,60,H.statusColor(status))));P.leaf(ctx, "status", 'mark', () => (H.status(ctx,x+30,y+32,status,o.t,14)));
    P.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,x+30,y+32,18,25,F.mod(o.t/4,1),H.statusColor(status),1.5,0.28)));
    P.leaf(ctx, "caption", 'label', () => (H.text(ctx,label,x+58,y+43,o,{max:w-72,p:1})));
  }));
  // not in EXPLAIN.kit: separately owned line and fill.
  H.points = (ctx,pts,color,p) => { p=P.progress(p);
    if(p<=0 || pts.length<3)return;
    ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.fillStyle=color;ctx.beginPath();P.leaf(ctx, "line", 'edge', () => (F.line(ctx,pts)));ctx.closePath();P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));ctx.restore();
  };
  EXPLAIN.codeKit = H;
})();
