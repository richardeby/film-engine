/* Ocean pack helpers. Load after FLAT / film, before this pack's pieces.
   EXPLAIN.oceanHelpers is internal drawing support, not a scene or renderer.
   All topic drawings use a 1280 x 720 local board through V={ox,oy,s}; identity
   is the default. p=0 draws nothing; labels:false keeps content, names, card bodies, values, axes and colour keys;
   titles, notes, qualifications and detail/explanation callouts hide.
   No retained animation state, clocks, unseeded randomness, or external assets. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  H.options = (o) => Object.assign({}, o || {}, {
    p: F.clamp(H.num(o && o.p, 1)), t: H.num(o && o.t, 0),
    alpha: F.clamp(H.num(o && o.alpha, 1)), labels: !o || o.labels !== false,
  });
  H.view = (V) => ({ ox: H.num(V && V.ox, 0), oy: H.num(V && V.oy, 0), s: Math.max(0.001, H.num(V && V.s, 1)) });
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.build(o.p) <= 0 || o.alpha <= 0) return false;
    V = H.view(V); ctx.save(); ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
    ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  };
  H.progress = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.48));
  H.item = (ctx, o, i, n, x, y, draw) => {
    const p = H.progress(o, i, n); if (p <= 0) return;
    const s = 0.92 + 0.08 * F.ease.back(p, 1.15);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(p); ctx.restore();
  };
  H.highlight = (o, key) => {
    if (typeof o.highlight === 'string') return o.highlight === key ? 1 : 0;
    return F.clamp(H.num(o.highlight && o.highlight[key], 0));
  };
  H.color = (o, key, base = C.teal) => F.mixHex(base, C.coral, H.highlight(o, key));
  H.text = (ctx, o, text, x, y, extra = {}) => {
    if (o.labels) F.label(ctx, text, x, y, o.p, Object.assign({ size: 36, color: C.text }, extra));
  };
  H.title = (ctx, o, text) => H.text(ctx, o, text, 60, 68, { size: 44 });
  H.note = (ctx, o, text) => H.text(ctx, o, text, 60, 690, { color: C.textDim, weight: 400 });
  H.call = (ctx, o, key, point, label, text, sub, side = 'right', i = 0, n = 1) => {
    if (!o.labels) return;
    F.callout(ctx, { x: point[0], y: point[1], lx: label[0], ly: label[1],
      text, sub, side, p: H.progress(o, i, n), t: o.t, size: 36, subSize: 36,
      color: H.color(o, key, C.tealLt) });
  };
  H.path = (ctx, pts, color, width = 3, close = false, fill = false) => {
    if (!pts || pts.length < 2) return;
    ctx.beginPath(); F.line(ctx, pts); if (close) ctx.closePath();
    if (fill) { ctx.fillStyle = color; ctx.fill(); }
    else { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); }
  };
  H.round = (ctx, x, y, w, h, color, r = 18) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  H.dot = (ctx, x, y, r, color) => {
    if (r <= 0) return;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  H.ellipse = (ctx, x, y, rx, ry, color, fill = true, width = 3) => {
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, F.TAU);
    if (fill) { ctx.fillStyle = color; ctx.fill(); }
    else { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); }
  };
  // Moving dots mark direction only: they are not a flow-rate measurement.
  // Water is not luminous. Only energy-bearing paths request energy:true.
  H.flow = (ctx, pts, p, t, color, opt = {}) => {
    if (p <= 0 || pts.length < 2) return;
    const q = F.clamp(p), P = F.poly(opt.smooth === false ? pts : F.sample(pts, false, 8));
    F.arrow(ctx, P.pts, F.ease.out(q), { color, width: opt.width || 5, head: 13, smooth: false, dash: opt.dash });
    const count = opt.count || 4;
    for (let k = 0; k < count; k++) {
      const u = F.mod(t * H.num(opt.speed, 0.08) + k / count, 1);
      if (u > F.ease.out(q)) continue;
      const a = F.at(P, u);
      if (opt.energy) F.glow(ctx, a[0], a[1], 17, color, 0.3 * q);
      H.dot(ctx, a[0], a[1], 4.5, color);
    }
  };
  H.anchor = (points, name, V) => F.pt(Object.prototype.hasOwnProperty.call(points,name) ? points[name] : [640, 360], H.view(V));
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name,2,['draw','chart']); EX[name] = api; EX.pieces[name] = api; };
  H.cardName = (ctx, o, key, point, label, text, sub, side = 'right', i = 0, n = 1) => {
    if (o.labels) return H.call(ctx, o, key, point, label, text, sub, side, i, n);
    return EX.parts.semantic(ctx, key, () => EX.parts.leaf(ctx, 'call', 'label', () =>
      F.label(ctx, text, label[0], label[1], H.progress(o, i, n),
        { size: 36, weight: 600, align: side === 'left' ? 'right' : 'left' })));
  };
  EX.oceanHelpers = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.highlight; H.highlight=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[2])],false,{state:1});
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

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.text(...args);
  };
})();
