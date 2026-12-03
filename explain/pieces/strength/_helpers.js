/* Strength pack shared helpers. Load after flat.js/film.js and before this pack.
   Every public piece: draw(ctx, V, {p:1,t:0,labels:true,highlight,alpha:1,...}).
   V maps a 1280x720 local panel to screen: {ox:0,oy:0,s:1} by default.
   No canvas creation, external assets, random state, or frame accumulation. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, d) => Number.isFinite(v) ? v : d;
  H.state = (o) => ({ p: F.clamp(H.num(o.p, 1)), t: H.num(o.t, 0), labels: o.labels !== false });
  H.part = (p, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(p, i, n, 0.42));
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.build(H.state(o).p) <= 0 || H.num(o.alpha, 1) <= 0) return false;
    V = V || {};
    ctx.save(); ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= F.clamp(H.num(o.alpha, 1));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
    return true;
  };
  H.item = (ctx, p, i, n, x, y, fn) => {
    const q = H.part(p, i, n); if (q <= 0) return;
    const e = F.ease.back(q, 1.1);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y + 10 * (1 - e)); ctx.scale(0.96 + 0.04 * e, 0.96 + 0.04 * e); ctx.translate(-x, -y);
    fn(q); ctx.restore();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash = []) => { return window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => {
    if (pts.length < 2) return;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.setLineDash([]);
  }); };
  H.dot = (ctx, x, y, r, color) => { return window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill(); }); };
  H.box = (ctx, x, y, w, h, color = C.indigo, r = 18) => { return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, Math.max(0, w), Math.max(0, h), r); ctx.fill();
  }); };
  H.blob = (ctx, pts, color) => { ctx.fillStyle = color; ctx.beginPath(); F.spline(ctx, pts, true); ctx.fill(); };
  H.label = (ctx, text, x, y, p, o = {}) => (p = window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (F.label(ctx, String(text), x, y, p, Object.assign({size:36}, o)))));
  H.title = (ctx, title, subtitle, s) => { return window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => {
    if (!s.labels) return;
    H.label(ctx, title, 60, 65, s.p, {size:46});
    if (subtitle) H.label(ctx, subtitle, 60, 112, H.part(s.p, 1, 2), {color:C.textDim});
  }); };
  H.note = (ctx, text, s, y = 683) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => { if (s.labels) H.label(ctx, text, 60, y, H.part(s.p, 2, 3), {color:C.textDim}); }); };
  H.call = (ctx, anchor, x, y, text, p, t, o = {}) => (p = window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (F.callout(ctx, Object.assign({x:anchor[0],y:anchor[1],lx:x,ly:y,text,p,t,size:36,subSize:36,color:C.tealLt},o)))));
  H.hot = (highlight, key) => {
    if (typeof highlight === 'string') return window.EXPLAIN.parts.hot(key, highlight === key ? 1 : 0);
    if (Array.isArray(highlight)) return window.EXPLAIN.parts.hot(key, highlight.includes(key) ? 1 : 0);
    return window.EXPLAIN.parts.hot(key, highlight && typeof highlight === 'object' ? F.clamp(H.num(highlight[key], 0)) : 0);
  };
  H.accent = (highlight, key, base = C.teal) => F.mixHex(base, C.coral, H.hot(highlight, key));
  H.pulse = (ctx, x, y, t, p = 1) => window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (F.glow(ctx, x, y, 22 + 3 * Math.sin(t * 2), C.amber, 0.3 * p)));
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api, name, 2); EX[name] = api; EX.pieces[name] = api; };
  EX.strengthHelpers = H;
})();
