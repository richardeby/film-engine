/* Shared drawing only: EXPLAIN.chemKit. No element index or external resources.
   All panels use 1280x720 design units and V = {ox:0, oy:0, s:1} by default.
   Molecules use centre-relative units. All animation is a pure function of t. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const K = EX.chemKit = {
    finite: (x, fallback = 0) => Number.isFinite(x) ? x : fallback,
    has: (obj, key) => Object.prototype.hasOwnProperty.call(obj, key),
    progress: o => F.clamp(Number.isFinite(o.p) ? o.p : 1),
    time: o => Number.isFinite(o.t) ? o.t : 0,
    color: { H: '#ffffff', C: '#414751', O: '#ed443e', N: '#397de1', Cl: '#51bb62', Na: '#aa79dc' },
    // Display radii, not measurements. NaCl uses a separate ionic convention.
    radii: { H: 25, C: 35, O: 32, N: 33, Cl: 37, Na: 39 },
  };
  K.enter = function (ctx, V, o) {
    if (EX.parts.build(K.progress(o)) === 0 || o.alpha === 0) return false;
    V = V || { ox: 0, oy: 0, s: 1 };
    ctx.save(); ctx.translate(K.finite(V.ox), K.finite(V.oy));
    const scale = Math.max(0.001, K.finite(V.s, 1)); ctx.scale(scale, scale);
    ctx.globalAlpha *= F.clamp(K.finite(o.alpha, 1));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; return true;
  };
  K.stage = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(K.progress(o), i, n, 0.45));
  K.label = (ctx, str, x, y, p = 1, opts = {}) => F.label(ctx, String(str), x, y, p,
    Object.assign({}, opts, { size: opts.micro ? opts.size : Math.max(28, opts.size || 36) }));
  K.heading = (ctx, str, o) => { if (o.labels !== false) K.label(ctx, str, 48, 62, K.stage(o), { size: 44 }); };
  K.note = (ctx, str, o, y = 682) => { if (o.labels !== false) K.label(ctx, str, 48, y, K.stage(o, 2, 3), { color: F.C.textDim }); };
  K.disc = (ctx, x, y, r, color, alpha = 1) => {
    if (r <= 0 || alpha <= 0) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  K.stroke = (ctx, points, color = F.C.blueLt, width = 3, alpha = 1, dash = []) => {
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, points); ctx.stroke(); ctx.restore();
  };
  K.panel = (ctx, x, y, w, h, p = 1, color = F.C.indigo) => {
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.fillStyle = color;
    ctx.beginPath(); F.rrect(ctx, x, y + 10 * (1 - F.ease.back(p)), w, h, 18); ctx.fill(); ctx.restore();
  };
  K.leader = (ctx, o, spec) => {
    if (o.labels === false) return;
    if (!spec.route) { F.callout(ctx, Object.assign({ p: K.stage(o, 1, 2), t: K.time(o), size: 36, color: F.C.tealLt }, spec)); return; }
    // Explicit polyline corridors avoid the kit spline crossing labels/shapes.
    const p = K.stage(o, 1, 2), color = spec.color || F.C.tealLt, size = Math.max(28, spec.size || 36);
    const points = [[spec.x, spec.y]].concat(spec.route), dir = spec.side === 'left' ? -1 : 1;
    K.stroke(ctx, F.sub(F.poly(points), 0, F.ease.out(p)), color, 2.5);
    K.disc(ctx, spec.x, spec.y, 5 * F.ease.back(p), color);
    ctx.save(); ctx.font = F.font(size); const width = ctx.measureText(spec.text).width; ctx.restore();
    K.stroke(ctx, [[spec.lx, spec.ly + 13], [spec.lx + dir * width * F.ease.out(p), spec.ly + 13]], color, 2.5);
    K.label(ctx, spec.text, spec.lx, spec.ly, p, { size, align: dir < 0 ? 'right' : 'left' });
    if (spec.sub) K.label(ctx, spec.sub, spec.lx, spec.ly + 52, p, { size: Math.max(28, spec.subSize || 36), align: dir < 0 ? 'right' : 'left', color: F.C.textDim });
  };
  K.tube = (ctx, a, b, width = 7, color = F.C.blueLt) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    if (length < 0.001) return;
    const nx = -dy / length, ny = dx / length, half = width / 2;
    const g = ctx.createLinearGradient(a[0] - nx * half, a[1] - ny * half, a[0] + nx * half, a[1] + ny * half);
    g.addColorStop(0, F.mixHex(color, F.C.ink, 0.48));
    g.addColorStop(0.28, F.mixHex(color, F.C.text, 0.42));
    g.addColorStop(0.55, color); g.addColorStop(1, F.mixHex(color, F.C.ink, 0.5));
    ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = width; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); ctx.restore();
  };
  K.atomBall = (ctx, symbol, x, y, r, p, highlight, showSymbol = true, minType = 28) => {
    if (p <= 0) return;
    const radius = r * Math.max(0, F.ease.back(p, 1.1)), color = K.color[symbol] || F.C.teal;
    if (radius < 0.01) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    if (highlight) K.disc(ctx, x, y, radius + 5, F.C.coral);
    const sphere = ctx.createRadialGradient(x - radius * 0.34, y - radius * 0.4, radius * 0.025, x - radius * 0.08, y - radius * 0.12, radius * 1.18);
    sphere.addColorStop(0, F.mixHex(color, '#ffffff', symbol === 'C' ? 0.38 : 0.64));
    sphere.addColorStop(0.27, F.mixHex(color, '#ffffff', 0.16));
    sphere.addColorStop(0.53, color);
    sphere.addColorStop(0.84, F.mixHex(color, F.C.ink, symbol === 'H' ? 0.18 : 0.3));
    sphere.addColorStop(1, F.mixHex(color, F.C.ink, symbol === 'H' ? 0.35 : 0.53));
    ctx.fillStyle = sphere; ctx.beginPath(); ctx.arc(x, y, radius, 0, F.TAU); ctx.fill();
    ctx.strokeStyle = F.rgba(F.C.blueLt, 0.32); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(x, y, Math.max(0.01, radius - 0.7), 0, F.TAU); ctx.stroke();
    ctx.strokeStyle = F.rgba('#ffffff', 0.18); ctx.lineWidth = Math.max(1, radius * 0.025);
    ctx.beginPath(); ctx.arc(x, y, radius * 0.92, Math.PI * 1.03, Math.PI * 1.48); ctx.stroke();
    ctx.restore();
    const size = Math.max(minType, Math.min(36, radius));
    // Suppress tiny labels instead of printing unreadable text inside small balls.
    if (showSymbol && radius >= size * 0.7) K.label(ctx, symbol, x, y + size * 0.3, p,
      { size, align: 'center', color: symbol === 'H' ? F.C.ink : F.C.text, shadow: false });
  };
  K.publish = (name, api) => { EX.parts.attach(api, name, 2); EX[name] = api; EX.pieces[name] = api; };

  // Semantic helper hooks: dormant on the ordinary draw path.

  EX.parts.decorate(K, 'label', a => ['row', 'row', a[1]], false, {p:4});

})();
