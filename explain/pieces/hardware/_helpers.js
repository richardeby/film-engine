/* Hardware pack helpers; load after flat.js / film.js, before hardware pieces.
   Local coordinates are a 1280 x 720 page. V={ox,oy,s} maps the entire piece,
   including type. Each draw accepts {p:0..1,t:seconds,labels:true,alpha:0..1,
   highlight:string|string[]|{part:0..1}}. No background and no retained time.
   Helpers are private to this pack at EXPLAIN.hardwareHelpers. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.int = (v, lo, hi, fallback = lo) => Math.round(F.clamp(H.num(v, fallback), lo, hi));
  H.bit = (v) => v === true || v === 1 ? 1 : 0;
  H.short = (v, n = 24) => { const s = String(v); return s.length > n ? s.slice(0, n - 1) + '\u2026' : s; };
  H.options = (o) => { o = o || {}; return Object.assign({}, o, { p: H.unit(o.p), t: H.num(o.t), alpha: H.unit(o.alpha), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false }); };
  H.view = (V) => ({ ox: H.num(V && V.ox), oy: H.num(V && V.oy), s: Math.max(0.001, H.num(V && V.s, 1)) });
  H.begin = (ctx, V, o) => {
    V = H.view(V); ctx.save(); ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
    ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  };
  H.hot = (o, name) => typeof o.highlight === 'string' ? +(o.highlight === name)
    : Array.isArray(o.highlight) ? +o.highlight.includes(name)
    : o.highlight && typeof o.highlight === 'object' ? H.unit(o.highlight[name], 0) : 0;
  H.part = (p, i = 0, n = 1) => F.stagger(p, i, n, 0.45);
  H.item = (ctx, p, x, y, draw) => { p=window.EXPLAIN.parts.progress(window.EXPLAIN.parts.build(p));
    if (p <= 0) return;
    const e = F.ease.back(p, 1.1), s = 0.92 + 0.08 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y + 12 * (1 - e)); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(); ctx.restore();
  };
  H.box = (ctx, x, y, w, h, color = C.tealDk, stroke, r = 16) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
  };
  H.dot = (ctx, x, y, r = 5, color = C.tealLt) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  };
  H.line = (ctx, pts, color = C.blueLt, w = 3, p = 1) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0 || pts.length < 2) return;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))))); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
  };
  H.wire = (ctx, pts, o, active = false, offset = 0) => {
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, F.rgba(C.blueLt, 0.45), 3, window.EXPLAIN.parts.progress(o.p))));
    if (active && window.EXPLAIN.parts.progress(o.p) > 0) {
      window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly(pts), F.mod(o.t * 0.5 + offset, 1.25), 0.22, C.amber, 3, F.ease.out(window.EXPLAIN.parts.progress(o.p)))));
    }
  };
  H.text = (ctx, s, x, y, p = 1, opt = {}) => (p=window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(s), x, y, window.EXPLAIN.parts.progress(p), Object.assign({ size: 36, shadow: false }, opt)))));
  H.title = (ctx, o, title, subtitle) => {
    if (!o.labels) return;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, title, 50, 65, window.EXPLAIN.parts.progress(o.p), { size: 48 })));
    if (subtitle) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, subtitle, 50, 115, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 3)), { color: C.textDim })));
  };
  H.note = (ctx, o, s) => { if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 50, 684, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 2, 3)), { color: C.textDim }))); };
  H.call = (ctx, o, a, lx, ly, text, sub, side = 'right', color = C.amber) => {
    if (!o.labels) return;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx, { x: a[0], y: a[1], lx, ly, text, sub, side, color, size: 36, subSize: 36, p: window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 2)), t: o.t })));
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
  H.nameCall = (ctx, o, a, lx, ly, text, sub, side = 'right', color = C.amber) => {
    
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((o.labels === false ? H.plainName : F.callout)(ctx, { x: a[0], y: a[1], lx, ly, text, sub, side, color, size: 36, subSize: 36, p: window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 2)), t: o.t })));
  };

  H.panel = (ctx, o, id, x, y, w, h, p, col, draw) => (p=window.EXPLAIN.parts.progress(window.EXPLAIN.parts.build(p)), H.item(ctx, p, x + w / 2, y + h / 2, () => {
    const hot = window.EXPLAIN.parts.hot(id, H.hot(o, id));
    window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, w, h, F.mixHex(col || C.tealDk, C.coral, hot * 0.2), hot ? C.coral : F.rgba(C.tealLt, 0.5))));
    // An inset rim and small corner contacts, not literal pin counts.
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 14, y + h - 12], [x + 14, y + 14], [x + w - 14, y + 14]], F.rgba(C.blueLt, 0.18), 2)));
    if (draw) draw();
  }));
  H.pins = (ctx, x, y, w, h, count = 12) => {
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + w * u, y - 8], [x + w * u, y]], C.tealLt, 3)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + w * u, y + h], [x + w * u, y + h + 8]], C.tealLt, 3)));
    }
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  EX.hardwareHelpers = H;
})();
