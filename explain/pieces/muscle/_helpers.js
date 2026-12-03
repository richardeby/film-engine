/* Muscle pack helpers; requires FLAT + explain/film.js. No drawing at load time.
   EXPLAIN.muscleKit: local 1280x720 coordinates, optional V={ox,oy,s}.
   begin/end isolate canvas state; part provides stagger/ease/overshoot.
   chart(ctx,{x,y,w,h},{series:[{id,color,points:[[x,y],...],dash}],xDomain,
     yDomain,xTicks:[{value,label}],yTicks,xLabel,p,t,labels,highlight,cursor})
   is a generic piecewise-linear chart, not a biological model. No spline overshoot.
   token(ctx,name,x,y,r,{p,t,labels,highlight}): symbolic library, NOT atom models.
   sarcomere(ctx,x,y,w,h,{p,t,shorten,highlight}): fixed-length filaments.
   All progress values are clamped; no wall clock, random state or dependencies. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const num = (v, d = 0) => Number.isFinite(v) ? v : d;
  const unit = (v, d = 0) => F.clamp(num(v, d));
  const progress = o => unit(o.p, 1);
  const time = o => num(o.t);
  function begin(ctx, V, o) {
    const p = window.EXPLAIN.parts.build(progress(o)), a = unit(o.alpha, 1);
    if (p <= 0 || a <= 0) return false;
    V = V || { ox: 0, oy: 0, s: 1 };
    const s = Math.max(0.001, num(V.s, 1));
    ctx.save(); ctx.translate(num(V.ox), num(V.oy)); ctx.scale(s, s);
    ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  }
  function part(ctx, p, i, n, x, y, fn) {
    const q = window.EXPLAIN.parts.progress(F.stagger(unit(p), i, n, 0.42));
    if (q <= 0) return;
    const e = F.ease.back(q, 1.15);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y + 12 * (1 - e)); ctx.scale(0.96 + 0.04 * e, 0.96 + 0.04 * e);
    ctx.translate(-x, -y); fn(q); ctx.restore();
  }
  function line(ctx, pts, color = C.blueLt, width = 3, alpha = 1) { return window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => {
    if (pts.length < 2) return;
    ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  }); }
  function box(ctx, x, y, w, h, color = C.tealDk, radius = 20, alpha = 1) { return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath();
    F.rrect(ctx, x, y, w, h, radius); ctx.fill();
  }); }
  function ellipse(ctx, x, y, rx, ry, color, alpha = 1) { return window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, F.TAU); ctx.fill();
  }); }
  function text(ctx, s, x, y, p = 1, o = {}) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    F.label(ctx, String(s), x, y, unit(p), Object.assign({ size: 36, color: C.text }, o));
  }); }
  function header(ctx, title, sub, o) { return window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => {
    if (o.labels === false) return;
    text(ctx, title, 48, 62, progress(o), { size: 46 });
    if (sub) text(ctx, sub, 48, 109, window.EXPLAIN.parts.progress(F.stagger(progress(o), 1, 3)), { color: C.textDim });
  }); }
  function footer(ctx, lines, o) { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (o.labels === false) return;
    lines.slice(0, 2).forEach((s, i) => text(ctx, s, 48, 648 + i * 43,
      window.EXPLAIN.parts.progress(F.stagger(progress(o), i + 1, 3)), { color: C.textDim }));
  }); }
  function call(ctx, o, x, y, lx, ly, label, sub, color = C.tealLt, i = 0, n = 1, side = 'right') { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (o.labels === false) return;
    F.callout(ctx, { x, y, lx, ly, text: label, sub, color, size: 36, subSize: 36,
      p: window.EXPLAIN.parts.progress(F.stagger(progress(o), i, n)), t: time(o), side });
  }); }
  function selected(o, id) {
    return window.EXPLAIN.parts.hot(id, typeof o.highlight === 'string' ? (o.highlight === id ? 1 : 0)
      : unit(o.highlight && o.highlight[id]));
  }
  const TOKENS = Object.freeze({ ATP: 'ATP', ADP: 'ADP', PCr: 'PCr', ACh: 'ACh', Ca: 'Ca2+', AA: 'AA' });
  function token(ctx, name, x, y, r, o = {}) { return window.EXPLAIN.parts.leaf(ctx, "token", 'mark', () => {
    const key = Object.prototype.hasOwnProperty.call(TOKENS, name) ? name : 'AA';
    part(ctx, progress(o), 0, 1, x, y, () => {
      const hi = selected(o, key), dy = Math.sin(time(o) * 1.7 + x * 0.01) * 1.2;
      if (hi) F.glow(ctx, x, y, r * 2.5, C.amber, hi * 0.35);
      ellipse(ctx, x, y + dy, r, r, hi ? C.amber : C.tealDk);
      text(ctx, TOKENS[key], x, y + 12 + dy, 1, { align: 'center', size: 36 });
    });
  }); }
  function fibre(ctx, x, y, w, h, o = {}) { return window.EXPLAIN.parts.part(ctx, "fibre", 'cell', () => {
    const col = o.color || C.teal;
    box(ctx, x, y - h / 2, w, h, col, h / 2);
    line(ctx, [[x + h / 2, y - h * 0.31], [x + w - h / 2, y - h * 0.31]], C.tealLt, 3, 0.5);
    for (let k = 1; k < 14; k++) {const _scopeA4186 = window.EXPLAIN.parts.begin(ctx, 'striation-' + k, 'mark', undefined); try {

      const xx = x + h * 0.4 + (w - h * 0.8) * k / 14;
      line(ctx, [[xx, y - h * 0.32], [xx, y + h * 0.32]], C.ink, 3, 0.28);
    
} finally { window.EXPLAIN.parts.end(_scopeA4186); }
}
    // Peripheral nuclei: symbolic count, not a longitudinal density claim.
    if (o.nuclei !== false) for (let k = 0; k < 3; k++)
      {const _scopeA4461 = window.EXPLAIN.parts.begin(ctx, 'nucleus-' + (k + 1), 'region', undefined); try {
ellipse(ctx, x + w * (0.2 + 0.3 * k), y + h * 0.31, h * 0.11, h * 0.06, C.blueLt);
} finally { window.EXPLAIN.parts.end(_scopeA4461); }
}
  }); }
  function sarcomere(ctx, x, y, w, h, o = {}) { return window.EXPLAIN.parts.part(ctx, "sarcomere", 'group', () => {
    const q = unit(o.shorten), left = x + w * 0.125 * q, right = x + w - w * 0.125 * q;
    const mid = x + w / 2, thin = w * 0.36, thick = w * 0.48;
    const zcol = selected(o, 'z') ? C.coral : C.blueLt;
    window.EXPLAIN.parts.part(ctx, "z-left", 'region', () => (line(ctx, [[left, y - h / 2], [left, y + h / 2]], zcol, 9)));
    window.EXPLAIN.parts.part(ctx, "z-right", 'region', () => (line(ctx, [[right, y - h / 2], [right, y + h / 2]], zcol, 9)));
const _scopeA4932 = window.EXPLAIN.parts.begin(ctx, "actin", 'region', undefined); try {
    for (const sy of [-1, 1]) {
      const yy = y + sy * h * 0.27;
      line(ctx, [[left, yy], [left + thin, yy]], selected(o, 'actin') ? C.coral : C.tealLt, 7);
      line(ctx, [[right - thin, yy], [right, yy]], selected(o, 'actin') ? C.coral : C.tealLt, 7);
      for (let j = 0; j <= 10; j++) {
        ellipse(ctx, left + thin * j / 10, yy, 3.4, 3.4, C.teal);
        ellipse(ctx, right - thin * j / 10, yy, 3.4, 3.4, C.teal);
      }
    }

} finally { window.EXPLAIN.parts.end(_scopeA4932); }
const _scopeA5379 = window.EXPLAIN.parts.begin(ctx, "myosin", 'region', undefined); try {
    line(ctx, [[mid - thick / 2, y], [mid + thick / 2, y]], selected(o, 'myosin') ? C.coral : C.blue, 12);
    for (const side of [-1, 1]) for (let j = 1; j <= 6; j++) {
      const xx = mid + side * thick * (0.09 + j * 0.056);
      for (const sy of [-1, 1]) {
        const swing = q > 0 ? Math.sin(time(o) * 4 + j) * 2 : 0;
        line(ctx, [[xx, y], [xx - side * (8 + swing), y + sy * h * 0.19]], C.blueLt, 3);
        ellipse(ctx, xx - side * (8 + swing), y + sy * h * 0.19, 4, 4, C.blueLt);
      }
    }

} finally { window.EXPLAIN.parts.end(_scopeA5379); }
    return { left, right, mid, thin, thick };
  }); }
  function cleanPoints(points) {
    if (!Array.isArray(points)) return [];
    return points.filter(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1]))
      .map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0]);
  }
  function sample(points, x) {
    if (!points.length) return 0;
    if (x <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) if (x <= points[i][0]) {
      const a = points[i - 1], b = points[i], d = b[0] - a[0];
      return d > 0 ? F.lerp(a[1], b[1], (x - a[0]) / d) : b[1];
    }
    return points[points.length - 1][1];
  }
  function chart(ctx, b, o = {}) {
    const xd = o.xDomain || [0, 1], yd = o.yDomain || [0, 1];
    const x0 = num(xd[0]), x1 = num(xd[1], 1), y0 = num(yd[0]), y1 = num(yd[1], 1);
    const X = x => b.x + (x - x0) / (x1 - x0 || 1) * b.w;
    const Y = y => b.y + b.h - (y - y0) / (y1 - y0 || 1) * b.h;
    const p = progress(o), series = Array.isArray(o.series) ? o.series : [];
    window.EXPLAIN.parts.part(ctx, "axes", 'axis', () => (part(ctx, p, 0, series.length + 1, b.x, b.y + b.h, () => {
      for (let j = 0; j <= 4; j++) line(ctx, [[b.x, b.y + b.h * j / 4], [b.x + b.w, b.y + b.h * j / 4]], C.blueLt, 1, 0.14);
      line(ctx, [[b.x, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]], C.blueLt, 3, 0.8);
      { // Axis values are content.
        for (const tick of o.xTicks || []) text(ctx, tick.label, X(tick.value), b.y + b.h + 45, 1, { align: 'center' });
        for (const tick of o.yTicks || []) text(ctx, tick.label, b.x - 18, Y(tick.value) + 12, 1, { align: 'right' });
        if (o.xLabel) text(ctx, o.xLabel, b.x + b.w / 2, b.y + b.h + 90, 1, { align: 'center', color: C.textDim });
      }
    })));
    series.forEach((s, i) => { return window.EXPLAIN.parts.part(ctx, s.id || ("series-" + (i + 1)), 'region', () => {
      const pts = cleanPoints(s.points); if (pts.length < 2) return;
      const q = window.EXPLAIN.parts.progress(F.stagger(p, i + 1, series.length + 1)), stop = F.lerp(x0, x1, F.ease.out(q));
      if (q <= 0) return;
      const visible = pts.filter(a => a[0] >= x0 && a[0] <= stop);
      visible.unshift([x0, sample(pts, x0)]);
      visible.push([stop, sample(pts, stop)]);
      ctx.save(); ctx.beginPath(); ctx.rect(b.x - 6, b.y - 6, b.w + 12, b.h + 12); ctx.clip();
      ctx.setLineDash(s.dash || []);
      line(ctx, visible.map(a => [X(a[0]), Y(a[1])]), s.color || C.tealLt, selected(o, s.id) ? 7 : 4.5);
      ctx.setLineDash([]);
      if (Number.isFinite(o.cursor) && o.cursor >= x0 && o.cursor <= stop) {
        const cx = X(o.cursor), cy = Y(sample(pts, o.cursor));
        ellipse(ctx, cx, cy, 6 + Math.sin(time(o) * 3) * 0.5, 6, s.color || C.tealLt);
      }
      ctx.restore();
    }); });
    return { X, Y };
  }
  function cardName(ctx, o, x, y, lx, ly, label, sub, color = C.tealLt, i = 0, n = 1, side = 'right') {
    if (o.labels !== false) return call(ctx, o, x, y, lx, ly, label, sub, color, i, n, side);
    return text(ctx, label, lx, ly, F.stagger(progress(o), i, n), { align: side === 'left' ? 'right' : 'left' });
  }
  EX.muscleKit = { cardName, num, unit, progress, time, begin, end: ctx => ctx.restore(), part, line, box,
    ellipse, text, header, footer, call, selected, token, TOKENS, fibre, sarcomere, chart, sample, cleanPoints };
})();
