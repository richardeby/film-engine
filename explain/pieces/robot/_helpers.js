/* Robotics pack helpers. EXPLAIN.robotKit; load after FLAT/film, before robot pieces.
   Canonical units are 1280x720 px, transformed by V={ox,oy,s} (identity by default).
   No canvas, DOM, clock, randomness or persistent animation state is created here. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.options = (o = {}) => Object.assign({}, o, { p: H.unit(o.p), t: H.num(o.t, 0), alpha: H.unit(o.alpha), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false });
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(o.p)) <= 0 || o.alpha <= 0) return false;
    V = V || { ox: 0, oy: 0, s: 1 };
    ctx.save(); ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= o.alpha * F.ease.out(window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(o.p))); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  };
  H.part = (ctx, o, i, n, x, y, draw) => {
    const p = window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(o.p), i, n, 0.45)); if (p <= 0) return;
    const s = 0.88 + 0.12 * F.ease.back(p, 1.2);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(p); ctx.restore();
  };
  H.rect = (ctx, x, y, w, h, color, r = 16, alpha = 1) => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  };
  H.dot = (ctx, x, y, r, color, alpha = 1) => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, alpha = 1, dash = []) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, pts))); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[4].labels === false) return; return H.text(...args); };
  H.text = (ctx, text, x, y, o, extra = {}) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(text), x, y, window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(o.p)), Object.assign({ size: 36, color: C.text }, extra))));
  };
  H.call = (ctx, text, x, y, lx, ly, o, extra = {}) => {
    if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx, Object.assign({ text, x, y, lx, ly, p: window.EXPLAIN.parts.progress(o.p), t: o.t, size: 36, subSize: 36, color: C.tealLt }, extra))));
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
  H.nameCall = (ctx, text, x, y, lx, ly, o, extra = {}) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((o.labels === false ? H.plainName : F.callout)(ctx, Object.assign({ text, x, y, lx, ly, p: window.EXPLAIN.parts.progress(o.p), t: o.t, size: 36, subSize: 36, color: C.tealLt }, extra))));
  };

  H.focus = (ctx, x, y, r, active, t) => {
    if (!active) return;
    ctx.save(); ctx.strokeStyle = F.rgba(C.coral, 0.7 + 0.15 * Math.sin(t * 3)); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
  };
  H.signal = (ctx, pts, t, p = 1, color = C.amber) => { p=window.EXPLAIN.parts.progress(p);
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, window.EXPLAIN.parts.progress(F.ease.out(p)), { color, width: 4, smooth: false })));
    if (p > 0) window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly(pts), F.mod(t * 0.45, 1.25), 0.16, color, 3, F.ease.out(p))));
  };
  H.arc = (ctx, x, y, r, a, b, color, width = 4, arrow = false) => {
    const pts = Array.from({ length: 33 }, (_, i) => [x + r * Math.cos(F.lerp(a, b, i / 32)), y + r * Math.sin(F.lerp(a, b, i / 32))]);
    if (arrow) window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, window.EXPLAIN.parts.progress(1), { color, width, smooth: false }))); else window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, color, width)));
  };
  H.joint = (ctx, x, y, r = 19, color = C.blue) => {
    window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, r, color))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, r * 0.57, C.ink))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - r * 0.16, y - r * 0.16, r * 0.22, C.blueLt)));
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  H.length = (x, fallback) => Number.isFinite(x) && x > 0 ? x : fallback;
  H.fk2 = (q1, q2, l1 = 2, l2 = 1.4) => {
    q1 = H.num(q1, 0); q2 = H.num(q2, 0); l1 = H.length(l1, 2); l2 = H.length(l2, 1.4);
    const elbow = [l1 * Math.cos(q1), l1 * Math.sin(q1)];
    return { elbow, tip: [elbow[0] + l2 * Math.cos(q1 + q2), elbow[1] + l2 * Math.sin(q1 + q2)] };
  };
  H.ik2 = (x, y, l1 = 2, l2 = 1.4) => {
    l1 = H.length(l1, 2); l2 = H.length(l2, 1.4);
    const empty = { reachable: false, singular: false, continuum: false, solutions: [] };
    if (!Number.isFinite(x) || !Number.isFinite(y)) return empty;
    const r = Math.hypot(x, y), tol = (l1 + l2) * 1e-10;
    if (r > l1 + l2 + tol || r < Math.abs(l1 - l2) - tol) return empty;
    if (r < tol && Math.abs(l1 - l2) < tol) return { reachable: true, singular: true, continuum: true, solutions: [{ q1: 0, q2: Math.PI }] };
    const c = F.clamp((x * x + y * y - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1);
    const a = Math.acos(c), singular = Math.abs(Math.sin(a)) < 1e-8;
    const solve = q2 => ({ q1: Math.atan2(y, x) - Math.atan2(l2 * Math.sin(q2), l1 + l2 * Math.cos(q2)), q2 });
    return { reachable: true, singular, continuum: false, solutions: singular ? [solve(a)] : [solve(a), solve(-a)] };
  };
  H.arm = (ctx, origin, scale, q1, q2, l1, l2, color = C.teal, alpha = 1) => {
    const a = H.fk2(q1, q2, l1, l2), to = v => [origin[0] + scale * v[0], origin[1] - scale * v[1]];
    const elbow = to(a.elbow), tip = to(a.tip);
    ctx.save(); ctx.globalAlpha *= alpha;
    window.EXPLAIN.parts.part(ctx, 'shoulder-link', 'region', () => (H.line(ctx, [origin, elbow], color, 25))); window.EXPLAIN.parts.part(ctx, 'elbow-link', 'region', () => (H.line(ctx, [elbow, tip], color, 20)));
    window.EXPLAIN.parts.link(ctx, 'shine', 'mark', undefined, () => (H.line(ctx, [[origin[0] - 3, origin[1] - 5], [elbow[0] - 3, elbow[1] - 5]], C.tealLt, 4, 0.45)));
    window.EXPLAIN.parts.part(ctx, 'shoulder', 'node', () => (H.joint(ctx, ...origin, 23))); window.EXPLAIN.parts.part(ctx, 'elbow', 'node', () => (H.joint(ctx, ...elbow, 18))); window.EXPLAIN.parts.part(ctx, 'tip', 'node', () => (H.dot(ctx, ...tip, 9, C.amber)));
    ctx.restore(); return { elbow, tip };
  };
  EX.robotKit = H;
})();
