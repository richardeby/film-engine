/* Robotics pack helpers. EXPLAIN.robotKit; load after FLAT/film, before robot pieces.
   Canonical units are 1280x720 px, transformed by V={ox,oy,s} (identity by default).
   No canvas, DOM, clock, randomness or persistent animation state is created here. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C;
  const H = {};
  // Shared option data; all behavior belongs to EXPLAIN.kit.
  H.captionPart={id:'caption',kind:'label',mode:"leaf"};

  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: ancestor label selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

// not in EXPLAIN.kit: staggered robot arrival passes resolved progress to authored geometry and preserves transform arithmetic.
  H.part = (ctx, o, i, n, x, y, draw) => {
    const p = P.progress(F.stagger(P.progress(o.p), i, n, 0.45)); if (p <= 0) return;
    const s = 0.88 + 0.12 * F.ease.back(p, 1.2);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(p); ctx.restore();
  };
  // not in EXPLAIN.kit: surface ownership wraps only fill, after legacy style and path commands.
  H.rect = (ctx, x, y, w, h, color, r = 16, alpha = 1) => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  };
  // not in EXPLAIN.kit: surface ownership wraps only fill, after legacy style and arc commands.
  H.dot = (ctx, x, y, r, color, alpha = 1) => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  };
  // not in EXPLAIN.kit: geometry and outline have separate ownership with legacy style-before-path order.
  H.line = (ctx, pts, color = C.blueLt, width = 3, alpha = 1, dash = []) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); P.leaf(ctx, "line", 'edge', () => (F.line(ctx, pts))); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
  };
  // labels:false hides annotation; values, axes and diagram names are content.

// A diagram name uses the callout's text position and reveal timing, without its decoration.

// not in EXPLAIN.kit: authored breathing focus ring preserves outline-only ownership.
  H.focus = (ctx, x, y, r, active, t) => {
    if (!active) return;
    ctx.save(); ctx.strokeStyle = F.rgba(C.coral, 0.7 + 0.15 * Math.sin(t * 3)); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
  };
  // not in EXPLAIN.kit: legacy FLAT arrow geometry and travelling spark choreography.
  H.signal = (ctx, pts, t, p = 1, color = C.amber) => { p=P.progress(p);
    P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, P.progress(F.ease.out(p)), { color, width: 4, smooth: false })));
    if (p > 0) P.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly(pts), F.mod(t * 0.45, 1.25), 0.16, color, 3, F.ease.out(p))));
  };
  // not in EXPLAIN.kit: sampled circular geometry delegates to legacy FLAT arrows or the owned line.
  H.arc = (ctx, x, y, r, a, b, color, width = 4, arrow = false) => {
    const pts = Array.from({ length: 33 }, (_, i) => [x + r * Math.cos(F.lerp(a, b, i / 32)), y + r * Math.sin(F.lerp(a, b, i / 32))]);
    if (arrow) P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, P.progress(1), { color, width, smooth: false }))); else P.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, color, width)));
  };
  // not in EXPLAIN.kit: authored three-circle joint artwork.
  H.joint = (ctx, x, y, r = 19, color = C.blue) => {
    P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, r, color))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, r * 0.57, C.ink))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - r * 0.16, y - r * 0.16, r * 0.22, C.blueLt)));
  };
  
  // not in EXPLAIN.kit: positive physical link-length validation.
  H.length = (x, fallback) => Number.isFinite(x) && x > 0 ? x : fallback;
  // not in EXPLAIN.kit: forward kinematics model.
  H.fk2 = (q1, q2, l1 = 2, l2 = 1.4) => {
    q1 = K.number(q1); q2 = K.number(q2); l1 = H.length(l1, 2); l2 = H.length(l2, 1.4);
    const elbow = [l1 * Math.cos(q1), l1 * Math.sin(q1)];
    return { elbow, tip: [elbow[0] + l2 * Math.cos(q1 + q2), elbow[1] + l2 * Math.sin(q1 + q2)] };
  };
  // not in EXPLAIN.kit: inverse kinematics and reachability model.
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
  // not in EXPLAIN.kit: authored robot links, shine and joint hierarchy.
  H.arm = (ctx, origin, scale, q1, q2, l1, l2, color = C.teal, alpha = 1) => {
    const a = H.fk2(q1, q2, l1, l2), to = v => [origin[0] + scale * v[0], origin[1] - scale * v[1]];
    const elbow = to(a.elbow), tip = to(a.tip);
    ctx.save(); ctx.globalAlpha *= alpha;
    P.part(ctx, 'shoulder-link', 'region', () => (H.line(ctx, [origin, elbow], color, 25))); P.part(ctx, 'elbow-link', 'region', () => (H.line(ctx, [elbow, tip], color, 20)));
    P.link(ctx, 'shine', 'mark', undefined, () => (H.line(ctx, [[origin[0] - 3, origin[1] - 5], [elbow[0] - 3, elbow[1] - 5]], C.tealLt, 4, 0.45)));
    P.part(ctx, 'shoulder', 'node', () => (H.joint(ctx, ...origin, 23))); P.part(ctx, 'elbow', 'node', () => (H.joint(ctx, ...elbow, 18))); P.part(ctx, 'tip', 'node', () => (H.dot(ctx, ...tip, 9, C.amber)));
    ctx.restore(); return { elbow, tip };
  };
  // not in EXPLAIN.kit: kept exactly as before because the pack's showcase and review scenes call it.
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  EXPLAIN.robotKit = H;
})();
