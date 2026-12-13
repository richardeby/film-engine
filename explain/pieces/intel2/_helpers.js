/* intel2 shared drawing helpers. Load after FLAT and film.js, before this pack.
   All pack draw(ctx, V, o) calls use 1280x720 design units; V={ox,oy,s},
   default {ox:0,oy:0,s:1}. Common options: p=1, t=0, alpha=1, labels=true,
   highlight: an id, array of ids, or {id: amount}. No retained animation state.
   Helpers intentionally use only the existing FLAT and Canvas 2D contracts. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  // Opt-in for the five build-controlled pages. Full plate from p=0;
  // p remains the authoritative clock. Freeze incidental decoration at the
  // authored final time, so only the explanatory carrier/effect can move.
  H.mechanism = (o = {}) => Object.assign({}, o, {
    clock: H.unit(o.p) * 16, p: 1, t: 16
  });
  H.effect = (time, start, end) => F.smooth(F.seg(time, start, end));
  H.hit = (value, id) => typeof value === 'string' ? +(value === id)
    : Array.isArray(value) ? +value.includes(id)
      : value && typeof value === 'object' ? H.unit(value[id], 0) : 0;
  H.scene = (ctx, V, o, paint) => {
    o = o || {}; V = V || {};
    const s = Object.assign({}, o, { p: H.unit(o.p), t: H.num(o.t, 0),
      alpha: H.unit(o.alpha), labels: o.labels !== false });
    if (window.EXPLAIN.parts.build(s.p) <= 0 || s.alpha <= 0) return;
    ctx.save();
    try {
      ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0));
      const scale = Math.max(0.001, H.num(V.s, 1)); ctx.scale(scale, scale);
      ctx.globalAlpha *= s.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      paint(s);
    } finally { ctx.restore(); }
  };
  H.part = (ctx, p, i, n, x, y, paint) => {
    const q = window.EXPLAIN.parts.progress(F.stagger(p, i, n, 0.5)); if (q <= 0) return;
    ctx.save();
    try {
      const k = 0.88 + 0.12 * F.ease.back(q, 1.15);
      ctx.globalAlpha *= F.ease.out(q);
      ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
      paint(q);
    } finally { ctx.restore(); }
  };
  H.box = (ctx, x, y, w, h, fill = C.indigo, stroke) => {
    ctx.fillStyle = fill; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 16); ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  };
  H.dot = (ctx, x, y, r, col) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  H.line = (ctx, pts, col = C.blueLt, width = 3, p = 1, dash = []) => {
    if (pts.length < 2 || p <= 0) return;
    ctx.save(); ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.lineWidth = width;
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.clamp(p))); ctx.stroke(); ctx.restore();
  };
  H.words = (ctx, lines, x, y, p = 1, o = {}) => {
    (Array.isArray(lines) ? lines : [String(lines)]).forEach((line, i) =>
      F.label(ctx, String(line), x, y + i * (o.leading || 44), p,
        { size: o.size || 36, weight: o.weight || 600, color: o.color || C.text,
          align: o.align || 'left' }));
  };
  H.heading = (ctx, s, title, sub) => {
    if (!s.labels) return;
    H.words(ctx, title, 60, 72, s.p, { size: 48 });
    if (sub) H.words(ctx, sub, 60, 123, window.EXPLAIN.parts.progress(F.stagger(s.p, 1, 3)), { color: C.textDim, weight: 400 });
  };
  H.note = (ctx, s, text, y = 672) => {
    if (s.labels) H.words(ctx, text, 60, y, window.EXPLAIN.parts.progress(F.stagger(s.p, 1, 2)), { color: C.textDim, weight: 400 });
  };
  H.call = (ctx, s, id, x, y, lx, ly, text, sub, side = 'right', p = s.p) => {
    if (s.labels) F.callout(ctx, { x, y, lx, ly, text, sub, side, p, t: s.t,
      size: 36, subSize: 36, color: H.hit(s.highlight, id) ? C.coral : C.amber });
  };
  H.packet = (ctx, pts, t, p, phase = 0, color = C.amber) => {
    if (p < 0.999 || pts.length < 2) return;
    F.spark(ctx, F.poly(pts), F.mod(t * 0.24 + phase, 1.25), 0.16, color, 3, 0.8);
  };
  H.person = (ctx, x, y, col = C.teal) => {
    H.dot(ctx, x, y - 17, 21, col);
    ctx.fillStyle = col; ctx.beginPath(); F.rrect(ctx, x - 33, y + 9, 66, 43, 20); ctx.fill();
    H.line(ctx, [[x - 12, y + 15], [x, y + 27], [x + 12, y + 15]], C.tealLt, 3);
  };
  H.radio = (ctx, x, y) => {
    H.box(ctx, x - 30, y + 5, 60, 27, C.tealDk, C.tealLt);
    H.line(ctx, [[x, y + 5], [x, y - 44]], C.tealLt, 5);
    H.dot(ctx, x, y - 44, 6, C.amber);
    for (const sign of [-1, 1]) H.line(ctx, [[x, y - 20], [x + sign * 24, y + 5]], C.teal, 3);
    for (let i = 0; i < 3; i++) H.dot(ctx, x - 16 + i * 15, y + 18, 3, C.blueLt);
  };
  H.paper = (ctx, x, y, w, h, col = C.tealDk) => {
    H.box(ctx, x, y, w, h, col, C.tealLt);
    for (let i = 0; i < 3; i++) H.line(ctx, [[x + 20, y + 23 + i * 18], [x + w - 24 - i * 17, y + 23 + i * 18]], F.rgba(C.blueLt, 0.45), 4);
  };
  /* Actual year positions, with separately authored label slots to prevent crowds.
     events: [{id,year,text,sub,lx,ly,side}], max 6; no connecting information sparks. */
  H.timeline = (ctx, s, start, end, events) => {
    start = H.num(start, 1945); end = Math.max(start + 1, H.num(end, 1991));
    const xAt = (year) => 100 + 1080 * F.clamp((year - start) / (end - start));
    H.line(ctx, [[100, 355], [1180, 355]], C.blue, 8, F.ease.out(window.EXPLAIN.parts.build(s.p)));
    const tickStep = Math.max(1, Math.ceil((end - start) / 10));
    const ticks = []; for (let yr = Math.ceil(start / tickStep) * tickStep; yr <= end; yr += tickStep) ticks.push(xAt(yr));
    ticks.forEach((x, i) => H.part(ctx, s.p, i, ticks.length, x, 355, () =>
      H.line(ctx, [[x, 345], [x, 365]], C.blueLt, 2)));
    events.slice(0, 6).filter(e => e && Number.isFinite(e.year)).forEach((e, i, a) => { return window.EXPLAIN.parts.part(ctx,String(e.id),'group',()=>{
      const x = xAt(e.year), q = window.EXPLAIN.parts.progress(F.stagger(s.p, i, a.length));
      const crowded = a.some((other, j) => i !== j && Math.abs(xAt(other.year) - x) < 38);
      const y = 355 + (crowded ? (i % 2 ? 24 : -24) : 0);
      H.part(ctx, s.p, i, a.length, x, y, () => {
        const hi = H.hit(s.highlight, e.id);
        if (crowded) H.line(ctx, [[x, 355], [x, y]], C.tealLt, 2);
        H.dot(ctx, x, y, 13 + hi * 3, hi ? C.coral : C.tealLt);
        ctx.strokeStyle = F.rgba(hi ? C.coral : C.tealLt, 0.45 + 0.12 * Math.sin(s.t * 2 + i)); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, 22, 0, F.TAU); ctx.stroke();
      });
      H.call(ctx, s, e.id, x, y, H.num(e.lx, 60 + i * 185), H.num(e.ly, i % 2 ? 490 : 215),
        String(e.text || e.year), e.sub ? String(e.sub) : '', e.side || 'right', q);
    }); });
    return xAt;
  };
  EX.intel2 = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.hit; H.hit=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'words', a=>['label','label',String(a[1])],false,{p:4});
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
{const call=H.call;H.call=(ctx,o,id,...args)=>window.EXPLAIN.parts.semantic(ctx,id,()=>call(ctx,o,id,...args));}
  // Constituent names keep their callout text placement, without annotation marks.
  const plainName = (ctx, text, lx, ly, p, side = 'right', sub, opt = {}) => {
    const pt = F.seg(p || 0, 0.42, 1), fade = 1 - F.ease.inOut(opt.out || 0);
    if (!(pt > 0) || !(fade > 0)) return;
    const align = side === 'left' ? 'right' : 'left', subSize = opt.subSize || 36;
    EX.parts.leaf(ctx, 'name', 'label', () => {
      F.label(ctx, text, lx, ly, pt, {size: opt.size || 36, weight: 600, align, alpha: fade});
      if (sub) F.label(ctx, sub, lx, ly + 14 + subSize + 8, opt.subP !== undefined ? opt.subP : F.seg(p, 0.6, 1),
        {size: subSize, weight: 400, align, color: C.textDim, alpha: fade});
    });
  };
  H.nameCall = (ctx, s, id, x, y, lx, ly, text, sub, side = 'right', p = s.p, subIsName = false) => {
    if (s.labels) return H.call(ctx, s, id, x, y, lx, ly, text, sub, side, p);
    EX.parts.semantic(ctx, id, () => plainName(ctx, text, lx, ly, p, side, subIsName ? sub : undefined));
  };
})();
