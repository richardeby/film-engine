/* [coin-lab] Shared drawing helpers. Load after FLAT/film, before coin pieces.
   All pieces use 1280x720 local units; V maps them by {ox,oy,s} like FLAT.
   Default V = FLAT.view(640,360,1). No background, clocks, I/O or frame history.
   Common options: p=1, t=0, alpha=1, labels=true, highlight (part name/index).
   EXPLAIN.coinHelpers is a drawing utility, not a cryptographic implementation. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 0) => F.clamp(H.num(v, fallback));
  H.int = (v, fallback, lo, hi) => Math.floor(F.clamp(H.num(v, fallback), lo, hi));
  H.short = (v, fallback, limit = 16) => typeof v === 'string' && v.length ? v.slice(0, limit) : fallback;
  H.fmt = (v, digits = 8) => H.num(v).toLocaleString('en-US', { maximumFractionDigits: digits });
  H.state = (o) => ({ ...o, p: H.unit(o.p, 1), t: H.num(o.t), alpha: H.unit(o.alpha, 1), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false });
  H.view = (V) => V && H.num(V.s) > 0 ? { ox: H.num(V.ox), oy: H.num(V.oy), s: V.s } : { ox: 0, oy: 0, s: 1 };
  H.anchor = (pt, V) => F.pt(pt || [640, 360], H.view(V));
  H.draw = (ctx, V, o, fn) => {
    const s = H.state(o || {}), v = H.view(V);
    if (window.EXPLAIN.parts.build(s.p) <= 0 || s.alpha <= 0) return;
    ctx.save();
    try {
      ctx.translate(v.ox, v.oy); ctx.scale(v.s, v.s); ctx.globalAlpha *= s.alpha;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      fn(s);
    } finally { ctx.restore(); }
  };
  H.grow = (s, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(s.p, i, n, 0.48));
  H.item = (ctx, s, x, y, i, n, fn) => {
    const p = H.grow(s, i, n); if (p <= 0) return;
    const k = 0.88 + 0.12 * F.ease.back(p, 1.2);
    ctx.save();
    try {
      ctx.globalAlpha *= F.ease.out(p);
      ctx.translate(x, y + (1 - F.ease.back(p, 1.1)) * 12);
      ctx.scale(k, k); ctx.translate(-x, -y); fn(p);
    } finally { ctx.restore(); }
  };
  H.rect = (ctx, x, y, w, h, color = C.indigo, radius = 20) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, radius); ctx.fill();
  };
  H.dot = (ctx, x, y, r, color) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3) => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.words(...args); };
  H.words = (ctx, s, text, x, y, o = {}) => {
    F.label(ctx, String(text), x, y, H.grow(s, o.i || 0, o.n || 1), {
      size: o.size || 36, color: o.color || C.text, align: o.align || 'left', weight: o.weight || 600,
    });
  };
  H.heading = (ctx, s, title, sub) => {
    H.annotation(ctx, s, title, 56, 78, { size: 48 });
    if (sub) H.annotation(ctx, s, sub, 56, 128, { color: C.textDim });
  };
  H.footer = (ctx, s, text, extra) => {
    H.annotation(ctx, s, text, 640, extra ? 646 : 670, { align: 'center', color: C.textDim });
    if (extra) H.annotation(ctx, s, extra, 640, 692, { align: 'center', color: C.textDim });
  };
  H.callout = (ctx, s, x, y, lx, ly, text, sub, side = 'right', color = C.amber) => {
    if (!s.labels) return;
    F.callout(ctx, { x, y, lx, ly, text, sub, side, color, p: H.grow(s, 2, 3), t: s.t, size: 36, subSize: 36 });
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
  H.nameCall = (ctx, s, x, y, lx, ly, text, sub, side = 'right', color = C.amber) => {
    
    (s.labels === false ? H.plainName : F.callout)(ctx, { x, y, lx, ly, text, sub, side, color, p: H.grow(s, 2, 3), t: s.t, size: 36, subSize: 36 });
  };

  H.card = (ctx, s, x, y, w, h, o = {}, contents = () => {}) => {
    H.item(ctx, s, x + w / 2, y + h / 2, o.i || 0, o.n || 1, () => {
      const accent = o.color || C.teal;
      H.rect(ctx, x, y, w, h, o.fill || C.ink, 22);
      ctx.strokeStyle = F.rgba(accent, 0.8); ctx.lineWidth = o.active ? 4 : 2;
      ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.stroke();
      H.rect(ctx, x + 18, y + 16, 44, 5, accent, 2);
      for (let j = 0; j < 3; j++) H.dot(ctx, x + w - 22 - j * 11, y + 18, 2.5, F.rgba(accent, 0.35 + 0.15 * Math.sin(s.t * 1.6 + j)));
      if (o.active) F.glow(ctx, x + 40, y + 19, 32, C.amber, 0.15 + 0.05 * Math.sin(s.t * 2));
      contents();
    });
  };
  H.arrow = (ctx, s, pts, o = {}) => {
    const p = F.ease.out(H.grow(s, o.i || 0, o.n || 1));
    F.arrow(ctx, pts, p, { color: o.color || C.blueLt, width: 3.5, head: 10, smooth: false, dash: o.dash });
    if (o.flow && p > 0.99) F.spark(ctx, F.poly(pts), F.mod(s.t * 0.36 + (o.phase || 0), 1.35), 0.16, C.amber, 2.5, 0.7);
  };
  H.cross = (ctx, x, y, r = 10) => {
    H.line(ctx, [[x - r, y - r], [x + r, y + r]], C.coral, 4);
    H.line(ctx, [[x + r, y - r], [x - r, y + r]], C.coral, 4);
  };
  H.key = (ctx, x, y, color = C.amber) => {
    ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 20, 0, F.TAU); ctx.stroke();
    H.line(ctx, [[x + 20, y], [x + 92, y], [x + 92, y + 17]], color, 8);
    H.line(ctx, [[x + 70, y], [x + 70, y + 13]], color, 8);
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name,2,['draw','chart']); EX[name] = api; EX.pieces[name] = api; };
  EX.coinHelpers = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  window.EXPLAIN.parts.decorate(H, 'words', a=>['label','label',String(a[2])],false,{state:1});
  window.EXPLAIN.parts.decorate(H,'title',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'heading',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'note',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'footer',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'lines',()=>['lines','label'],true);
  window.EXPLAIN.parts.decorate(H,'wrap',()=>['wrap','label'],true);
  window.EXPLAIN.parts.decorate(H,'call',()=>['call','label'],true);
  window.EXPLAIN.parts.decorate(H,'callout',()=>['callout','label'],true);
  window.EXPLAIN.parts.decorate(H,'nameCall',()=>['callout','label'],true);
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
{const item=H.item;H.item=(ctx,s,...args)=>item(ctx,window.EXPLAIN.parts.enabled(ctx)?Object.assign({},s,{p:window.EXPLAIN.parts.progress(s.p)}):s,...args);}
})();
