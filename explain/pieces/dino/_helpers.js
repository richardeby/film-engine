/* Dino pack private style adapters. Load after FLAT/film, before the pack.
   All diagrams use a 1280x720 local plate and optional V={ox,oy,s}.
   No canvas allocation, browser APIs, assets, randomness or retained animation state.
   Common options: p=1 (build), t=0 (seconds), alpha=1, labels=true,
   highlight: a named part or {part: strength}. See ASSETS-DINO.md. */
(function () {
  'use strict';
  const F = window.FLAT, E = window.EXPLAIN, C = F.C;
  const num = (v, d) => Number.isFinite(v) ? v : d;
  const unit = (v, d = 0) => F.clamp(num(v, d));
  const progress = (o) => unit(o.p, 1);
  const time = (o) => num(o.t, 0);
  const hi = (o, key) => window.EXPLAIN.parts.hot(key, typeof o.highlight === 'string' ? +(o.highlight === key) : unit(o.highlight && o.highlight[key]));
  function begin(ctx, V, o) {
    if (!window.EXPLAIN.parts.build(progress(o)) || !unit(o.alpha, 1)) return false;
    V = V || {};
    const s = num(V.s, 1); if (s <= 0) return false;
    ctx.save(); ctx.translate(num(V.ox, 0), num(V.oy, 0)); ctx.scale(s, s);
    ctx.globalAlpha *= unit(o.alpha, 1);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  }
  function pop(ctx, x, y, p, fn, scale = true) {p = window.EXPLAIN.parts.progress(p); 
    p = unit(p); if (!p) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y + (1 - F.ease.back(p, 1.1)) * 10);
    const s = scale ? 0.88 + 0.12 * F.ease.back(p, 1.1) : 1;
    ctx.scale(s, s); fn(); ctx.restore();
  }
  function shape(ctx, pts, color, smooth = true) { return window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => {
    if (!pts || pts.length < 3) return;
    ctx.fillStyle = color; ctx.beginPath();
    if (smooth) F.spline(ctx, pts, true); else { F.line(ctx, pts); ctx.closePath(); }
    ctx.fill();
  }); }
  function line(ctx, pts, color = C.blueLt, width = 3, dash) { return window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => {
    if (!pts || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.setLineDash(dash || []); ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  }); }
  function ellipse(ctx, x, y, rx, ry, color, rot = 0) { return window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => {
    if (!(rx > 0 && ry > 0)) return;
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, F.TAU); ctx.fill();
  }); }
  function box(ctx, x, y, w, h, color = C.indigo, r = 16) { return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    if (!(w > 0 && h > 0)) return;
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  }); }
  function label(ctx, text, x, y, p = 1, opts = {}) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    F.label(ctx, text, x, y, p, Object.assign({size: 36, shadow: false}, opts));
  }); }
  function heading(ctx, title, sub, o) { return window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => {
    if (o.labels === false) return;
    label(ctx, title, 60, 64, progress(o), {size: 46});
    if (sub) label(ctx, sub, 60, 112, window.EXPLAIN.parts.progress(F.stagger(progress(o), 1, 3)), {color: C.textDim});
  }); }
  function call(ctx, x, y, lx, ly, text, sub, p, o = {}) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    F.callout(ctx, Object.assign({x, y, lx, ly, text, sub, p, size: 36, subSize: 36, color: C.tealLt}, o));
  }); }
  function emphasis(ctx, x, y, w, h, amount, t) { return window.EXPLAIN.parts.leaf(ctx, "emphasis", 'mark', () => {
    if (!amount) return;
    ctx.save(); ctx.strokeStyle = F.rgba(C.coral, amount * (0.8 + 0.2 * Math.sin(t * 2)));
    ctx.lineWidth = 3; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 14); ctx.stroke(); ctx.restore();
  }); }
  // Explicit cubic/quadratic paths keep anatomical tips bounded while rounding
  // the rest of the silhouette. Commands are M/L/Q/C/Z with local coordinates.
  function path(ctx, commands) {
    ctx.beginPath();
    for (const c of commands) {
      if (c[0] === 'M') ctx.moveTo(c[1], c[2]);
      else if (c[0] === 'L') ctx.lineTo(c[1], c[2]);
      else if (c[0] === 'Q') ctx.quadraticCurveTo(c[1], c[2], c[3], c[4]);
      else if (c[0] === 'C') ctx.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]);
      else if (c[0] === 'Z') ctx.closePath();
    }
  }
  function gradient(ctx, color, top, bottom) {
    const g = ctx.createLinearGradient(0, top, 0, bottom);
    g.addColorStop(0, F.mixHex(color, C.tealLt, 0.28));
    g.addColorStop(0.48, color);
    g.addColorStop(1, F.mixHex(color, C.tealDk, 0.58));
    return g;
  }
  function fillPath(ctx, commands, color) { return window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => { path(ctx, commands); ctx.fillStyle = color; ctx.fill(); }); }
  function strokePath(ctx, commands, color, width = 3) { return window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => {
    ctx.save(); path(ctx, commands); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.restore();
  }); }
  function eye(ctx, x, y, r, t = 0) { return window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => {
    const open = F.mod(t, 4.3) < 0.11 ? 0.16 : 1;
    ellipse(ctx, x, y, r * 1.4, r * open, C.tealDk);
    ellipse(ctx, x, y, r, r * 0.78 * open, C.amber);
    ellipse(ctx, x + r * 0.13, y, r * 0.47, r * 0.7 * open, C.ink);
    if (open > 0.5) ellipse(ctx, x - r * 0.22, y - r * 0.28, r * 0.24, r * 0.24, C.text);
  }); }
  // Short, angular feature leaders route through explicit empty-space waypoints.
  // Unlike the kit's large naming callout, these never add an obscuring ring.
  function leader(ctx, points, p = 1, color = C.tealLt) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "leader", 'mark', () => {
    if (p <= 0 || points.length < 2) return;
    const P = F.poly(points);
    line(ctx, F.sub(P, 0, F.ease.out(p)), F.rgba(color, 0.85), 2);
    ellipse(ctx, points[0][0], points[0][1], 3.5, 3.5, color);
  }); }
  const register = (name, api) => { window.EXPLAIN.parts.attach(api,name,2); E[name] = api; E.pieces[name] = api; };
  E.dinoHelpers = {num, unit, progress, time, hi, begin, pop, shape, line, ellipse, box, label, heading, call, emphasis, path, gradient, fillPath, strokePath, eye, leader, register};
})();
