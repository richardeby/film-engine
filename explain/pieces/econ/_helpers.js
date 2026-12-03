/* Economics pack helpers. Load after FLAT / film, before the econ pieces.
   Every draw(ctx, V, o) uses a local 1280 x 720 design; V={ox,oy,s}, default
   identity. p builds, t supplies secondary motion, labels:false hides annotations and keeps diagram content,
   highlight is a key or array of keys. No background is painted by a piece.
   Quantitative positions never overshoot; only decorative entrances do. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, d) => typeof v === 'number' && Number.isFinite(v) ? v : d;
  H.unit = (v, d = 1) => F.clamp(H.num(v, d));
  H.fmt = (n, d = 0) => Number.isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : 'undefined';
  H.pct = (n, d = 1) => H.fmt(n * 100, d) + '%';
  H.on = (o, key) => o.highlight === key || (Array.isArray(o.highlight) && o.highlight.includes(key));
  H.part = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(H.unit(o.p), i, n, 0.45));
  H.text = (ctx, s, x, y, o, extra = {}) => {
    
    F.label(ctx, String(s), x, y, H.unit(o.p), Object.assign({ size: 36 }, extra));
  };
  H.lines = (ctx, lines, x, y, o, extra = {}) => lines.forEach((s, i) => H.text(ctx, s, x, y + i * 46, o, extra));
  H.callout = (ctx, point, x, y, text, sub, o, color = C.amber) => {
    if (o.labels === false) return;
    F.callout(ctx, { x: point[0], y: point[1], lx: x, ly: y, text, sub,
      p: H.part(o, 2, 3), t: H.num(o.t, 0), size: 36, subSize: 36, color });
  };
  H.begin = (ctx, V, o, title, sub) => {
    if (window.EXPLAIN.parts.build(H.unit(o.p)) <= 0) return false;
    V = V || { ox: 0, oy: 0, s: 1 };
    if (![V.ox, V.oy, V.s].every(Number.isFinite) || V.s <= 0) return false;
    ctx.save(); ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    window.EXPLAIN.parts.fragment(ctx,'title','title',null,()=>{if (o.labels === false) return; H.text(ctx, title, 56, 64, o, { size: 48 });
    if (sub) H.text(ctx, sub, 56, 116, o, { color: C.textDim });});
    return true;
  };
  H.end = (ctx, o, note) => { if (note && o.labels !== false) H.text(ctx, note, 56, 684, o, { color: C.textDim }); ctx.restore(); };
  H.item = (ctx, o, i, n, fn) => {
    const p = H.part(o, i, n); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(0, (1 - F.ease.back(p, 1.1)) * 16); fn(p); ctx.restore();
  };
  H.box = (ctx, x, y, w, h, color = C.teal, active = false, t = 0) => {
    ctx.fillStyle = F.rgba(color, 0.16); ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.fill();
    ctx.strokeStyle = F.rgba(active ? C.coral : color, active ? 0.95 : 0.65); ctx.lineWidth = active ? 4 : 2;
    ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.stroke();
    // Small edge marks are decoration; their breathing does not change data.
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = F.rgba(color, 0.45 + 0.15 * Math.sin(t * 1.2 + i));
      ctx.beginPath(); ctx.arc(x + 20 + i * 12, y + 16, 2.5, 0, F.TAU); ctx.fill();
    }
  };
  H.line = (ctx, points, color, p = 1, width = 4, dash = []) => {
    if (points.length < 2 || p <= 0) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(points), 0, F.ease.out(p))); ctx.stroke(); ctx.restore();
  };
  H.dot = (ctx, point, color, o, active = false) => {
    const p = H.part(o, 1, 2); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    if (active) F.glow(ctx, point[0], point[1], 28, color, 0.25 + 0.08 * Math.sin(H.num(o.t, 0) * 3));
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(point[0], point[1], 9, 0, F.TAU); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(point[0], point[1], 6, 0, F.TAU); ctx.fill(); ctx.restore();
  };
  H.arrow = (ctx, pts, o, color = C.amber, signal = false) => {
    const p = H.part(o, 1, 3); F.arrow(ctx, pts, F.ease.out(p), { color, width: 4, head: 11, smooth: false });
    if (signal && p > 0.99) F.spark(ctx, F.poly(pts), F.mod(H.num(o.t, 0) * 0.18, 1), 0.12, color, 2, 0.65);
  };
  // Fixed linear axes. Series are clipped, so user-supplied data cannot escape
  // the plot. Callers must choose ranges containing values they wish to teach.
  H.axes = (ctx, b, o) => {
    const X = (x) => b.x + (x - b.xmin) / (b.xmax - b.xmin) * b.w;
    const Y = (y) => b.y + b.h - (y - b.ymin) / (b.ymax - b.ymin) * b.h;
    const p = H.part(o);
    (b.xticks || []).forEach((v) => {
      H.line(ctx, [[X(v), b.y], [X(v), b.y + b.h]], F.rgba(C.blueLt, 0.12), p, 1);
      H.text(ctx, H.fmt(v), X(v), b.y + b.h + 42, o, { align: 'center', color: C.textDim });
    });
    (b.yticks || []).forEach((v) => {
      H.line(ctx, [[b.x, Y(v)], [b.x + b.w, Y(v)]], F.rgba(C.blueLt, 0.12), p, 1);
      H.text(ctx, H.fmt(v), b.x - 18, Y(v) + 12, o, { align: 'right', color: C.textDim });
    });
    H.line(ctx, [[b.x, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]], C.blueLt, p, 3);
    return { X, Y, b, point: (x, y) => [X(x), Y(y)] };
  };
  H.series = (ctx, plot, data, color, o, dash = []) => {
    ctx.save(); ctx.beginPath(); ctx.rect(plot.b.x, plot.b.y, plot.b.w, plot.b.h); ctx.clip();
    H.line(ctx, data.map((d) => plot.point(d[0], d[1])), color, H.part(o, 1, 3), 5, dash); ctx.restore();
  };
  H.invalid = (ctx, V, o, title, reason) => {
    if (!H.begin(ctx, V, o, title, 'Check the supplied teaching example')) return;
    H.lines(ctx, [reason, 'No quantitative diagram drawn.'], 80, 310, o);
    H.end(ctx, o, 'See ASSETS-ECON.md for the supported input ranges.');
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name,2,['draw','chart']); EX[name] = api; EX.pieces[name] = api; };
  EX.econHelpers = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.on; H.on=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[1])],false,{state:4});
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
window.EXPLAIN.parts.decorate(H,'series',()=>['series','region'],true,{state:4});

  // Text is diagram content. Annotations retain the existing labels switch.
  H.nameCall=(ctx,point,x,y,text,sub,o,color=C.amber)=>{
    if(o.labels!==false)return H.callout(ctx,point,x,y,text,sub,o,color);
    return H.text(ctx,text,x,y,o,{color});
  };
  H.annotation=(...args)=>{if(args[4].labels!==false)return H.text(...args);};
  H.annotationLines=(...args)=>{if(args[4].labels!==false)return H.lines(...args);};
})();
