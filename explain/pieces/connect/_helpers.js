/* Connections pack shared helpers. Requires FLAT and film.js; no drawing on load.
   EXPLAIN.connect: finite numeric guards, screen mapping, text, strokes and nodes.
   All pack draw calls are stateless. V={ox,oy,s}, s>0; omit V for screen pixels.
   Common o={p:1,t:0,alpha:1,labels:true,highlight:0}; no randomness or wall clock.
   Invalid semantic data returns {error} and a readable notice, never invented data. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback = 0) => Number.isFinite(v) ? v : fallback;
  H.pos = (v, fallback = 1) => Number.isFinite(v) && v > 0 ? v : fallback;
  H.unit = (v, fallback = 0) => F.clamp(H.num(v, fallback));
  H.list = (v) => Array.isArray(v) ? v : [];
  H.view = (V) => ({ ox: H.num(V && V.ox), oy: H.num(V && V.oy), s: H.pos(V && V.s) });
  H.point = (p, V) => F.pt(p, H.view(V));
  H.state = (o = {}) => ({ p: H.unit(o.p, 1), t: H.num(o.t), alpha: H.unit(o.alpha, 1), labels: o.labels !== false });
  H.color = (c, fallback = C.teal) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? c : fallback;
  H.selected = (h, id) => h != null && id != null && (Array.isArray(h) ? h.includes(id) : h === id);
  H.format = (v, digits = 0) => H.num(v).toLocaleString('en-US', { maximumFractionDigits: Math.max(0, Math.min(6, H.num(digits))) });
  H.tick = (v) => v !== 0 && (Math.abs(v) < 0.01 || Math.abs(v) >= 1e7) ? v.toExponential(2) : H.format(v, 4);
  H.stroke = (ctx, pts, color, width = 3, p = 1, dash) => {
    if (pts.length < 2 || p <= 0) return;
    ctx.save(); ctx.strokeStyle = H.color(color, C.blueLt); ctx.lineWidth = H.pos(width, 3);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, H.unit(p))); ctx.stroke(); ctx.restore();
  };
  H.round = (ctx, x, y, w, h, r, color) => {
    if (!(w > 0 && h > 0)) return;
    ctx.fillStyle = H.color(color); ctx.beginPath(); F.rrect(ctx, x, y, w, h, Math.max(0, r)); ctx.fill();
  };
  H.dot = (ctx, x, y, r, color) => {
    if (!(r > 0)) return;
    ctx.fillStyle = H.color(color); ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  H.label = (ctx, text, x, y, p, o = {}) => F.label(ctx, String(text == null ? '' : text), x, y, p,
    Object.assign({ color: C.text, shadow: false }, o, { size: Math.max(28, H.num(o.size, 36)) }));
  H.callout = (ctx, text, at, label, p, t, o = {}) => F.callout(ctx, Object.assign({ x: at[0], y: at[1],
    lx: label[0], ly: label[1], text: String(text), p, t, size: 36, subSize: 36, color: C.coral }, o));
  H.notice = (ctx, V, error, o = {}) => {
    const q = H.state(o); if (q.p && q.labels) {
      const a = H.point([H.num(o.x, 80), H.num(o.y, 180)], V);
      ctx.save(); ctx.globalAlpha *= q.alpha;
      H.label(ctx, error, a[0], a[1], q.p, { color: C.coral }); ctx.restore();
    }
    return { error };
  };
  H.box = (V, o = {}) => {
    const v = H.view(V), xy = H.point([H.num(o.x, 160), H.num(o.y, 200)], v);
    return { x: xy[0], y: xy[1], w: H.pos(o.w, 940) * v.s, h: H.pos(o.h, 330) * v.s };
  };
  H.register = (name, api) => { EX.parts.attach(api, name, 3); EX[name] = api; EX.pieces[name] = api; };
  EX.connect = H;

  // Semantic helper hooks: dormant on the ordinary draw path.

  EX.parts.decorate(H, 'label', a => ['row', 'row', a[1]], false, {p:4});

})();
