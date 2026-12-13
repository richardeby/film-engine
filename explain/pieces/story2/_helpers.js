/* Story 2 pack helpers. Load after FLAT/EXPLAIN and before the eight pieces.
   Design units are 1280 x 720; draw(ctx, V, o), V={ox,oy,s}, defaults to identity.
   Shared o: p=1, t=0, alpha=1, labels=true, highlight=id | [ids] | {id:0..1}.
   No ground is painted by a piece. All motion is a pure function of options.
   Text is >=36 design px. Custom copy is wrapped/ellipsized to its stated box;
   use concise copy and inspect it. No automatic grammatical rewriting.
   These helpers are pack-local; the existing kit is unchanged. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, C = F.C;
  const H = {};
  H.boxPart={id:'box',kind:'card',mode:'leaf'};
  H.dotPart={id:'dot',kind:'mark',mode:'leaf'};
  H.linePart={id:'line',kind:'edge',mode:'leaf'};


  // not in EXPLAIN.kit: string-only content.
  H.str = (v, fallback = '') => typeof v === 'string' ? v : fallback;
  // not in EXPLAIN.kit: record filter/cap.
  H.list = (v, fallback, max) => (Array.isArray(v) ? v : fallback).filter(x => x && typeof x === 'object').slice(0, max);

  // not in EXPLAIN.kit: back-rise/out-alpha split.
  H.group = (ctx, p, x, y, draw) => { p=R.progress(p);
    if (p <= 0) return;
    ctx.save(); const e = F.ease.back(p, 1.1), s = 0.96 + 0.04 * e;
    ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y + 12 * (1 - e));
    ctx.scale(s, s); ctx.translate(-x, -y); draw(); ctx.restore();
  };

  // not in EXPLAIN.kit: font-leaking ellipsis.
  H.fit = (ctx, value, width, size = 36, weight = 400) => {
    const text = H.str(value); ctx.font = F.font(size, weight);
    if (ctx.measureText(text).width <= width) return text;
    let s = text; while (s && ctx.measureText(s + '…').width > width) s = s.slice(0, -1);
    return s + '…';
  };
  // not in EXPLAIN.kit: in-scope progress and legacy text layout.
  H.text = (ctx, value, x, y, width, o = {}) => {
    const size = Math.max(36, K.number(o.size,{fallback:36})), weight = o.weight || 400;
    const s = H.fit(ctx, value, width, size, weight);
    K.text(ctx,{text:s,x,y,p:K.number(o.p,{fallback:1,min:0,max:1}),shadow:true,size, weight, color: o.color || C.text, align: o.align || 'left'});
  };
  // not in EXPLAIN.kit: legacy last-row wrapping.
  H.wrap = (ctx, value, x, y, width, lines = 2, o = {}) => {
    const size = Math.max(36, K.number(o.size,{fallback:36})), weight = o.weight || 400;
    ctx.font = F.font(size, weight);
    const words = H.str(value).split(/\s+/).filter(Boolean); let line = '', row = 0;
    while (words.length && row < lines) {
      const next = words.shift(), test = line ? line + ' ' + next : next;
      if (ctx.measureText(test).width <= width || !line) line = test;
      else {H.text(ctx, line, x, y + row * (size + 10), width, o); row++; line = next;}
      if (row === lines - 1) {line += words.length ? ' ' + words.join(' ') : ''; words.length = 0;}
    }
    if (row < lines && line) H.text(ctx, line, x, y + row * (size + 10), width, o);
  };
  // not in EXPLAIN.kit: font-leaking fitted captions.
  H.callout = (ctx, o, a) => {
    if (!o.labels) return;
    const p = a.p === undefined ? o.p : a.p;
    const text = H.fit(ctx, a.text, a.width || 300, 36, 600);
    K.callout(ctx,Object.assign({}, a, {text, p, t: o.t, size: 36, subSize: 36,
      sub: a.sub ? H.fit(ctx, a.sub, a.width || 300) : undefined}));
  };
  // not in EXPLAIN.kit: bare-name layout/timing.
  H.nameCall =(ctx,o,a)=>{
    if(o.labels)return H.callout(ctx,o,a);
    H.text(ctx,a.text,a.lx,a.ly,a.width||300,{p:a.p===undefined?o.p:a.p,size:36,weight:600,color:a.color||C.amber,align:a.side==='left'?'right':'left'});
    if(a.bareSub && a.sub)H.text(ctx,a.sub,a.lx,a.ly+43,a.width||300,{p:a.p===undefined?o.p:a.p,size:36,color:C.textDim});
  };
  // not in EXPLAIN.kit: nested title layout.
  H.title = (ctx, o, title, note) => {
    if (!o.labels) return;
    H.text(ctx, H.str(o.title, title), 60, 76, 1160, {p: o.p, size: 48, weight: 600});
    if (note) H.text(ctx, note, 60, 126, 1160, {p: o.p, color: C.textDim});
  };
  // not in EXPLAIN.kit: fitted footer layout.
  H.footer = (ctx, o, text) => {if (o.labels) H.text(ctx, H.str(o.note, text), 60, 681, 1160, {p: o.p, color: C.textDim});};
  // not in EXPLAIN.kit: glow artwork.
  H.energy = (ctx, x, y, t, amount = 1) => {
    F.glow(ctx, x, y, 26 + F.breathe(t, 3.5, 2), C.amber, 0.32 * amount);
    K.marker(ctx,{x,y,rx:4,fill:F.rgba(C.amberCore, amount),clampRadius:true,isolate:false,part:H.dotPart});
  };
  // not in EXPLAIN.kit: icon artwork.
  H.icon = (ctx, name, x, y, t, color = C.tealLt) => {
    ctx.save(); ctx.translate(x, y); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3;
    const circle = (a, b, r) => {ctx.beginPath(); ctx.arc(a, b, r, 0, F.TAU); ctx.stroke();};
    if (name === 'lens') {circle(-3, -3, 12); K.path(ctx,{points:[[6,6],[19,19]],stroke:color,width:5,dash:[],part:H.linePart});}
    else if (name === 'heart') {
      ctx.beginPath(); ctx.moveTo(0,17); ctx.bezierCurveTo(-34,-4,-13,-25,0,-10);
      ctx.bezierCurveTo(13,-25,34,-4,0,17); ctx.fill();
    } else if (name === 'star') {
      ctx.beginPath(); for (let i=0;i<10;i++) {const a=i*Math.PI/5-Math.PI/2,r=i%2?9:20;
        if(i) ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r); else ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
      ctx.closePath(); ctx.fill();
    } else if (name === 'planet') {circle(0,0,13); ctx.beginPath(); ctx.ellipse(0,0,23,7,-0.4,0,F.TAU); ctx.stroke();}
    else if (name === 'eye') {ctx.beginPath(); ctx.moveTo(-22,0); ctx.quadraticCurveTo(0,-23,22,0); ctx.quadraticCurveTo(0,23,-22,0); ctx.stroke(); circle(0,0,6);}
    else if (name === 'pulse') K.path(ctx,{points:[[-22,0],[-12,0],[-5,-17],[4,17],[12,0],[22,0]],stroke:color,dash:[],part:H.linePart});
    else {K.box(ctx,{x:-16,y:-21,w:32,h:42,fill:C.indigo,stroke:color,radius:22,isolate:false,part:H.boxPart}); for(let i=0;i<3;i++) K.path(ctx,{points:[[-9,-10+i*10],[9,-10+i*10]],stroke:color,width:2,dash:[],part:H.linePart});}
    K.marker(ctx,{x:24,y:-23 + F.breathe(t, 4, 1.5),rx:2,fill:C.amber,clampRadius:true,isolate:false,part:H.dotPart}); ctx.restore();
  };
  // Opt-in approved playback. These pages are build-controlled: p is the clock.
  // A stationary full plate uses the original 16-second endpoint pose.
  // not in EXPLAIN.kit: pack playback clock.
  H.mechanism = o => {
    const s = K.state(o,{labels:'boolean'});
    return Object.assign({}, s, {clock: s.p * 16, p: 1, t: 16});
  };
  EX.story2 = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  R.decorate(H, 'text', a=>['label','label',String(a[1])],false,{state:5});
  R.decorate(H,'title',()=>['title','title'],true);
  R.decorate(H,'footer',()=>['note','label'],true);
  R.decorate(H,'wrap',()=>['wrap','label'],true);
  R.decorate(H,'callout',()=>['callout','label'],true);
  R.decorate(H,'icon',()=>['icon','region'],true);
  R.decorate(H,'energy',()=>['energy','mark'],true);
})();
