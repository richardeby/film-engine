/* Neuro2 private style adapters. Load after existing pieces, before this pack.
   EXPLAIN.neuro2: local coordinates are 1280x720 design pixels. draw(ctx,V,o)
   uses V={ox,oy,s}, default identity. p builds, t animates, alpha fades,
   labels:false keeps diagram content, card/node names and bodies, values and axes;
   titles, notes, qualifications and detail/explanation callouts hide; highlight accepts an id, array or map.
   No ground is drawn by pieces. Every call restores the caller's canvas state. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (x, fallback) => Number.isFinite(x) ? x : fallback;
  H.p = o => F.clamp(H.num(o.p, 1));
  H.t = o => H.num(o.t, 0);
  H.g = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(H.p(o), i, n, 0.38));
  H.hot = (o, id) => window.EXPLAIN.parts.hot(id, typeof o.highlight === 'string' ? +(o.highlight === id)
    : Array.isArray(o.highlight) ? +o.highlight.includes(id)
    : o.highlight && typeof o.highlight === 'object' ? F.clamp(H.num(o.highlight[id], 0)) : 0);
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.build(H.p(o)) <= 0 || H.num(o.alpha, 1) <= 0) return false;
    V = V || { ox: 0, oy: 0, s: 1 };
    ctx.save(); ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= F.clamp(H.num(o.alpha, 1)) * F.ease.out(window.EXPLAIN.parts.build(H.p(o)));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; return true;
  };
  H.end = ctx => ctx.restore();
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api, name, 2); EX[name] = api; EX.pieces[name] = api; };
  H.txt = (ctx, text, x, y, o = {}, extra = {}) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (o.labels === false) return;
    F.label(ctx, text, x, y, H.g(o, extra.i || 0, extra.n || 1),
      Object.assign({ size: 36, color: C.text, weight: 600 }, extra));
  }); };
  H.call = (ctx, pt, lx, ly, text, o = {}, extra = {}) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (o.labels === false) return;
    F.callout(ctx, Object.assign({ x: pt[0], y: pt[1], lx, ly, text,
      p: H.g(o, extra.i || 0, extra.n || 1), t: H.t(o), size: 36, subSize: 36,
      side: 'right', color: C.tealLt }, extra));
  }); };
  H.note = (ctx, text, o, y = 679) => window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.txt(ctx, text, 640, y, o,
    { align: 'center', color: C.textDim, weight: 400 })));
  H.line = (ctx, pts, col = C.tealLt, width = 4, p = 1, dash) => {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => {
    if (p <= 0 || !pts || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    const path = F.poly(pts); ctx.beginPath(); F.line(ctx, F.sub(path, 0, F.ease.out(p)));
    ctx.stroke(); ctx.restore();
  }); };
  H.oval = (ctx, x, y, rx, ry, col, p = 1, t = 0) => {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => {
    if (p <= 0) return;
    const e = Math.max(0, F.ease.back(p, 1.1));
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(x, y, rx * e, ry * e, 0, 0, F.TAU); ctx.fill();
    // A restrained moving edge glint, not tissue motion or neural activity.
    ctx.strokeStyle = F.rgba(C.blueLt, 0.18 + 0.04 * Math.sin(t * 1.3));
    ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x - rx * 0.08, y - ry * 0.1,
      rx * e * 0.78, ry * e * 0.72, 0, Math.PI * 1.1, Math.PI * 1.85); ctx.stroke();
    ctx.restore();
  }); };
  H.box = (ctx, x, y, w, h, col, p = 1) => {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    if (p <= 0) return;
    const e = F.ease.back(p, 1.1);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x + w / 2, y + h / 2); ctx.scale(0.92 + 0.08 * e, 0.92 + 0.08 * e);
    ctx.fillStyle = col; ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 20); ctx.fill(); ctx.restore();
  }); };
  H.node = (ctx, x, y, r, id, o, i = 0, n = 1, col = C.teal) => {
    const g = H.g(o, i, n), hot = H.hot(o, id);
    H.oval(ctx, x, y, r, r * 0.76, F.mixHex(col, C.coral, hot * 0.8), g, H.t(o));
    if (hot && g > 0) F.ring(ctx, x, y, r, r + 20, F.mod(H.t(o) * 0.5, 1), C.coral, 2, hot);
  };
  H.flow = (ctx, pts, o, i = 0, n = 1, col = C.amber, speed = 0.18) => { return window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => {
    const g = H.g(o, i, n); if (g <= 0 || pts.length < 2) return;
    const path = F.poly(pts);
    F.arrow(ctx, pts, F.ease.out(g), { color: col, width: 4, head: 11, smooth: false, alpha: 0.65 });
    if (o.animate !== false) {
      const u = F.mod(H.t(o) * speed - i * 0.13, 1);
      if (u <= F.ease.out(g)) F.spark(ctx, path, u, 0.09, col, 3, F.ease.out(g) * 0.75);
    }
  }); };
  H.brain = (ctx, o, V = { ox: 370, oy: 180, s: 530 }) => {
    EX.brain.draw(ctx, V, { t: H.t(o), alpha: ctx.globalAlpha * F.ease.out(window.EXPLAIN.parts.build(H.g(o))) * 0.45, stem: false });
    return V;
  };
  H.anchor = (pt, V) => F.pt(pt, V || { ox: 0, oy: 0, s: 1 });
  H.cardName = (ctx, pt, lx, ly, text, o = {}, extra = {}) => {
    if (o.labels !== false) return H.call(ctx, pt, lx, ly, text, o, extra);
    if (extra.nameSub && extra.sub) return EX.parts.leaf(ctx, 'label', 'label', () => {
      const align = extra.side === 'left' ? 'right' : 'left', p = H.g(o, extra.i || 0, extra.n || 1);
      F.label(ctx, text, lx, ly, p, { size: 36, weight: 600, align });
      F.label(ctx, extra.sub, lx, ly + 58, p, { size: 36, weight: 400, align, color: C.textDim });
    });
    return H.content(ctx, text, lx, ly, o, { ...extra, align: extra.side === 'left' ? 'right' : 'left' });
  };
  EX.neuro2 = H;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[4];
    if (state && state.labels === false) args[4] = { ...state, labels: true };
    return H.txt(...args);
  };
})();
