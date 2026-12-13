/* Ocean pack helpers. Load after FLAT / film, before this pack's pieces.
   EXPLAIN.oceanHelpers is internal drawing support, not a scene or renderer.
   All topic drawings use a 1280 x 720 local board through V={ox,oy,s}; identity
   is the default. p=0 draws nothing; labels:false keeps content, names, card bodies, values, axes and colour keys;
   titles, notes, qualifications and detail/explanation callouts hide.
   No retained animation state, clocks, unseeded randomness, or external assets. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, K=EX.kit, P=EX.parts;
  const H = {labelPart:{id:'label',kind:'label',mode:'leaf'}};
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it transitively
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  
  // not in EXPLAIN.kit: coordinate normalization for external anchors
  H.view = (V) => ({ ox: H.num(V && V.ox, 0), oy: H.num(V && V.oy, 0), s: Math.max(0.001, H.num(V && V.s, 1)) });
  
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it transitively
  H.progress = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.48));
  // not in EXPLAIN.kit: exact .92 + .08 * back scale arithmetic.
  H.item = (ctx, o, i, n, x, y, draw) => {
    const p = H.progress(o, i, n); if (p <= 0) return;
    const s = 0.92 + 0.08 * F.ease.back(p, 1.15);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(p); ctx.restore();
  };
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it transitively
  H.highlight = (o, key) => {
    if (typeof o.highlight === 'string') return o.highlight === key ? 1 : 0;
    return F.clamp(H.num(o.highlight && o.highlight[key], 0));
  };
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it transitively
  H.color = (o, key, base = C.teal) => F.mixHex(base, C.coral, H.highlight(o, key));
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it
  H.text = (ctx, o, text, x, y, extra = {}) => {
    if (o.labels) F.label(ctx, text, x, y, o.p, Object.assign({ size: 36, color: C.text }, extra));
  };
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it
  H.title = (ctx, o, text) => H.text(ctx, o, text, 60, 68, { size: 44 });
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it
  H.note = (ctx, o, text) => H.text(ctx, o, text, 60, 690, { color: C.textDim, weight: 400 });
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it
  H.call = (ctx, o, key, point, label, text, sub, side = 'right', i = 0, n = 1) => {
    if (!o.labels) return;
    F.callout(ctx, { x: point[0], y: point[1], lx: label[0], ly: label[1],
      text, sub, side, p: H.progress(o, i, n), t: o.t, size: 36, subSize: 36,
      color: H.color(o, key, C.tealLt) });
  };
  // not in EXPLAIN.kit: skips missing/single-point paths before decorated ink.
  H.path = (ctx, pts, color, width = 3, close = false, fill = false) => {
    if (!pts || pts.length < 2) return;
    ctx.beginPath(); F.line(ctx, pts); if (close) ctx.closePath();
    if (fill) { ctx.fillStyle = color; ctx.fill(); }
    else { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); }
  };
  // not in EXPLAIN.kit: pre-path fill style order.
  H.round = (ctx, x, y, w, h, color, r = 18) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  // not in EXPLAIN.kit: pre-path fill style order.
  H.dot = (ctx, x, y, r, color) => {
    if (r <= 0) return;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  // not in EXPLAIN.kit: pre-path fill style order.
  
  // Moving dots mark direction only: they are not a flow-rate measurement.
  // Water is not luminous. Only energy-bearing paths request energy:true.
  // not in EXPLAIN.kit: FLAT arrow and traveling spark choreography
  H.flow = (ctx, pts, p, t, color, opt = {}) => {
    if (p <= 0 || pts.length < 2) return;
    const q = F.clamp(p), pathModel = F.poly(opt.smooth === false ? pts : F.sample(pts, false, 8));
    F.arrow(ctx, pathModel.pts, F.ease.out(q), { color, width: opt.width || 5, head: 13, smooth: false, dash: opt.dash });
    const count = opt.count || 4;
    for (let k = 0; k < count; k++) {
      const u = F.mod(t * H.num(opt.speed, 0.08) + k / count, 1);
      if (u > F.ease.out(q)) continue;
      const a = F.at(pathModel, u);
      if (opt.energy) F.glow(ctx, a[0], a[1], 17, color, 0.3 * q);
      H.dot(ctx, a[0], a[1], 4.5, color);
    }
  };
  // not in EXPLAIN.kit: pack-specific anchor fallback and coordinate mapping
  H.anchor = (points, name, V) => F.pt(Object.prototype.hasOwnProperty.call(points,name) ? points[name] : [640, 360], H.view(V));
  
  // not in EXPLAIN.kit: bare-name progress and ownership differ.
  H.cardName = (ctx, o, key, point, label, text, sub, side = 'right', i = 0, n = 1) => {
    if (o.labels) return H.call(ctx, o, key, point, label, text, sub, side, i, n);
    return EX.parts.semantic(ctx, key, () => EX.parts.leaf(ctx, 'call', 'label', () =>
      F.label(ctx, text, label[0], label[1], H.progress(o, i, n),
        { size: 36, weight: 600, align: side === 'left' ? 'right' : 'left' })));
  };
  // Shared authored options are data; EXPLAIN.kit owns their drawing.


  H.ellipseInk={clampRadius:true,isolate:false,part:{id:'ellipse',kind:'region',mode:'leaf'}};
  EX.oceanHelpers = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.highlight; // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it transitively
  H.highlight=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  P.decorate(H, 'text', a=>['label','label',String(a[2])],false,{state:1});
  P.decorate(H,'title',()=>['title','title'],true);
  P.decorate(H,'note',()=>['note','label'],true);
  P.decorate(H,'call',()=>['call','label'],true);
  P.decorate(H,'round',()=>['round','region'],true);
  P.decorate(H,'dot',()=>['dot','mark'],true);
  P.decorate(H,'path',()=>['path','edge'],true);
  P.decorate(H,'flow',()=>['flow','edge'],true);
{const call=H.call;// not in EXPLAIN.kit: kept exactly as before because scenes/_assets-ocean.js calls it
  H.call=(ctx,o,id,...args)=>window.EXPLAIN.parts.semantic(ctx,id,()=>call(ctx,o,id,...args));}

  // Diagram content survives labels:false; annotation helpers keep their guards.
  
})();
