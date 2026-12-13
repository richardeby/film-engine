/* Story 2 pack helpers. Load after FLAT/EXPLAIN and before the eight pieces.
   Design units are 1280 x 720; draw(ctx, V, o), V={ox,oy,s}, defaults to identity.
   Shared o: p=1, t=0, alpha=1, labels=true, highlight=id | [ids] | {id:0..1}.
   No ground is painted by a piece. All motion is a pure function of options.
   Text is >=36 design px. Custom copy is wrapped/ellipsized to its stated box;
   use concise copy and inspect it. No automatic grammatical rewriting.
   These helpers are pack-local; the existing kit is unchanged. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 0) => F.clamp(H.num(v, fallback));
  H.str = (v, fallback = '') => typeof v === 'string' ? v : fallback;
  H.list = (v, fallback, max) => (Array.isArray(v) ? v : fallback).filter(x => x && typeof x === 'object').slice(0, max);
  H.state = o => {
    o = o && typeof o === 'object' ? o : {};
    return Object.assign({}, o, {p: H.unit(o.p, 1), t: H.num(o.t, 0), alpha: H.unit(o.alpha, 1), labels: o.labels !== false});
  };
  H.hot = (o, id) => typeof o.highlight === 'string' ? +(o.highlight === id) :
    Array.isArray(o.highlight) ? +o.highlight.includes(id) : H.unit(o.highlight && o.highlight[id]);
  H.part = (o, i, n) => window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.48));
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.build(o.p) <= 0 || o.alpha <= 0) return false;
    V = V && typeof V === 'object' ? V : {};
    ctx.save(); ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  };
  H.end = ctx => ctx.restore();
  H.group = (ctx, p, x, y, draw) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    ctx.save(); const e = F.ease.back(p, 1.1), s = 0.96 + 0.04 * e;
    ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y + 12 * (1 - e));
    ctx.scale(s, s); ctx.translate(-x, -y); draw(); ctx.restore();
  };
  H.box = (ctx, x, y, w, h, color = C.navy, border) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.fill();
    if (border) {ctx.strokeStyle = border; ctx.lineWidth = 2; ctx.stroke();}
  };
  H.dot = (ctx, x, y, r, color) => {ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();};
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash = []) => {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.fit = (ctx, value, width, size = 36, weight = 400) => {
    const text = H.str(value); ctx.font = F.font(size, weight);
    if (ctx.measureText(text).width <= width) return text;
    let s = text; while (s && ctx.measureText(s + '…').width > width) s = s.slice(0, -1);
    return s + '…';
  };
  H.text = (ctx, value, x, y, width, o = {}) => {
    const size = Math.max(36, H.num(o.size, 36)), weight = o.weight || 400;
    const s = H.fit(ctx, value, width, size, weight);
    F.label(ctx, s, x, y, H.unit(o.p, 1), {size, weight, color: o.color || C.text, align: o.align || 'left'});
  };
  H.wrap = (ctx, value, x, y, width, lines = 2, o = {}) => {
    const size = Math.max(36, H.num(o.size, 36)), weight = o.weight || 400;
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
  H.callout = (ctx, o, a) => {
    if (!o.labels) return;
    const p = a.p === undefined ? o.p : a.p;
    const text = H.fit(ctx, a.text, a.width || 300, 36, 600);
    F.callout(ctx, Object.assign({}, a, {text, p, t: o.t, size: 36, subSize: 36,
      sub: a.sub ? H.fit(ctx, a.sub, a.width || 300) : undefined}));
  };
  H.nameCall=(ctx,o,a)=>{
    if(o.labels)return H.callout(ctx,o,a);
    H.text(ctx,a.text,a.lx,a.ly,a.width||300,{p:a.p===undefined?o.p:a.p,size:36,weight:600,color:a.color||C.amber,align:a.side==='left'?'right':'left'});
    if(a.bareSub && a.sub)H.text(ctx,a.sub,a.lx,a.ly+43,a.width||300,{p:a.p===undefined?o.p:a.p,size:36,color:C.textDim});
  };
  H.title = (ctx, o, title, note) => {
    if (!o.labels) return;
    H.text(ctx, H.str(o.title, title), 60, 76, 1160, {p: o.p, size: 48, weight: 600});
    if (note) H.text(ctx, note, 60, 126, 1160, {p: o.p, color: C.textDim});
  };
  H.footer = (ctx, o, text) => {if (o.labels) H.text(ctx, H.str(o.note, text), 60, 681, 1160, {p: o.p, color: C.textDim});};
  H.energy = (ctx, x, y, t, amount = 1) => {
    F.glow(ctx, x, y, 26 + F.breathe(t, 3.5, 2), C.amber, 0.32 * amount);
    H.dot(ctx, x, y, 4, F.rgba(C.amberCore, amount));
  };
  H.icon = (ctx, name, x, y, t, color = C.tealLt) => {
    ctx.save(); ctx.translate(x, y); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3;
    const circle = (a, b, r) => {ctx.beginPath(); ctx.arc(a, b, r, 0, F.TAU); ctx.stroke();};
    if (name === 'lens') {circle(-3, -3, 12); H.line(ctx, [[6,6],[19,19]], color, 5);}
    else if (name === 'heart') {
      ctx.beginPath(); ctx.moveTo(0,17); ctx.bezierCurveTo(-34,-4,-13,-25,0,-10);
      ctx.bezierCurveTo(13,-25,34,-4,0,17); ctx.fill();
    } else if (name === 'star') {
      ctx.beginPath(); for (let i=0;i<10;i++) {const a=i*Math.PI/5-Math.PI/2,r=i%2?9:20;
        if(i) ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r); else ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
      ctx.closePath(); ctx.fill();
    } else if (name === 'planet') {circle(0,0,13); ctx.beginPath(); ctx.ellipse(0,0,23,7,-0.4,0,F.TAU); ctx.stroke();}
    else if (name === 'eye') {ctx.beginPath(); ctx.moveTo(-22,0); ctx.quadraticCurveTo(0,-23,22,0); ctx.quadraticCurveTo(0,23,-22,0); ctx.stroke(); circle(0,0,6);}
    else if (name === 'pulse') H.line(ctx,[[-22,0],[-12,0],[-5,-17],[4,17],[12,0],[22,0]],color,3);
    else {H.box(ctx,-16,-21,32,42,C.indigo,color); for(let i=0;i<3;i++) H.line(ctx,[[-9,-10+i*10],[9,-10+i*10]],color,2);}
    H.dot(ctx, 24, -23 + F.breathe(t, 4, 1.5), 2, C.amber); ctx.restore();
  };
  // Opt-in approved playback. These pages are build-controlled: p is the clock.
  // A stationary full plate uses the original 16-second endpoint pose.
  H.mechanism = o => {
    const s = H.state(o);
    return Object.assign({}, s, {clock: s.p * 16, p: 1, t: 16});
  };
  EX.story2 = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.hot; H.hot=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[1])],false,{state:5});
  window.EXPLAIN.parts.decorate(H,'title',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'heading',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'note',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'footer',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'lines',()=>['lines','label'],true);
  window.EXPLAIN.parts.decorate(H,'wrap',()=>['wrap','label'],true);
  window.EXPLAIN.parts.decorate(H,'call',()=>['call','label'],true);
  window.EXPLAIN.parts.decorate(H,'callout',()=>['callout','label'],true);
  window.EXPLAIN.parts.decorate(H,'axes',()=>['axes','axis'],true);
  window.EXPLAIN.parts.decorate(H,'axis',()=>['axis','axis'],true);
  window.EXPLAIN.parts.decorate(H,'box',()=>['box','card'],true);
  window.EXPLAIN.parts.decorate(H,'panel',()=>['panel','card'],true);
  window.EXPLAIN.parts.decorate(H,'rect',()=>['rect','region'],true);
  window.EXPLAIN.parts.decorate(H,'round',()=>['round','region'],true);
  window.EXPLAIN.parts.decorate(H,'circle',()=>['circle','mark'],true);
  window.EXPLAIN.parts.decorate(H,'dot',()=>['dot','mark'],true);
  window.EXPLAIN.parts.decorate(H,'ellipse',()=>['ellipse','region'],true);
  window.EXPLAIN.parts.decorate(H,'line',()=>['line','edge'],true);
  window.EXPLAIN.parts.decorate(H,'path',()=>['path','edge'],true);
  window.EXPLAIN.parts.decorate(H,'flow',()=>['flow','edge'],true);
  window.EXPLAIN.parts.decorate(H,'arrow',()=>['arrow','edge'],true);
  window.EXPLAIN.parts.decorate(H,'icon',()=>['icon','region'],true);
  window.EXPLAIN.parts.decorate(H,'person',()=>['person','region'],true);
  window.EXPLAIN.parts.decorate(H,'paper',()=>['paper','region'],true);
  window.EXPLAIN.parts.decorate(H,'radio',()=>['radio','region'],true);
  window.EXPLAIN.parts.decorate(H,'packet',()=>['packet','mark'],true);
  window.EXPLAIN.parts.decorate(H,'key',()=>['key','region'],true);
  window.EXPLAIN.parts.decorate(H,'cross',()=>['cross','mark'],true);
  window.EXPLAIN.parts.decorate(H,'energy',()=>['energy','mark'],true);
})();
