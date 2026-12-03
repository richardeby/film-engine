/* EXPLAIN.langBigO.draw(ctx,V,{p,t,labels,highlight,scale:'linear'|'log',nMax,yMax})
   Shared axes for representative f(n), NOT measured runtime or exact Big-O
   definitions. Linear defaults n=1..8, y=0..256. Log view n=2..16, y=1..65536.
   highlight: 'constant'|'log'|'linear'|'nlogn'|'square'|'exponential'.
   Library .curves exports {id,label,f,color,dash}; .value(id,n) is numerical.
   p draws curves on, t moves a sample dot; clipped growth has a boundary arrow. */
(function () {
  'use strict';
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  const curves = [
    { id: 'constant', label: 'O(1)', f: (n) => 1, color: C.tealLt, dash: [3, 5] },
    { id: 'log', label: 'O(log n)', f: (n) => Math.log2(n), color: C.blueLt, dash: [12, 7] },
    { id: 'linear', label: 'O(n)', f: (n) => n, color: C.teal, dash: [] },
    { id: 'nlogn', label: 'O(n log n)', f: (n) => n * Math.log2(n), color: C.blue, dash: [18, 6] },
    { id: 'square', label: 'O(n^2)', f: (n) => n * n, color: C.amber, dash: [] },
    { id: 'exponential', label: 'O(2^n)', f: (n) => Math.pow(2, n), color: C.coral, dash: [] },
  ];
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), log = o.scale === 'log';
    const minN = log ? 2 : 1, maxN = F.clamp(H.num(o.nMax, log ? 16 : 8), minN + 1, 32);
    const maxY = F.clamp(H.num(o.yMax, log ? 65536 : 256), 16, Math.pow(2, 32));
    const x0 = 145, x1 = 870, y0 = 590, y1 = 190;
    const X = (n) => F.lerp(x0, x1, (n - minN) / (maxN - minN));
    const Y = (v) => F.lerp(y0, y1, log ? Math.log2(Math.max(1, v)) / Math.log2(maxY) : v / maxY);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Big-O: comparing growth', 'Representative functions; constants and lower-order terms are omitted.', o)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, log ? 'f(n), log scale' : 'f(n), linear scale', 65, 158, o)));
    for (let i = 0; i <= 4; i++) { const _partC1863 = window.EXPLAIN.parts.begin(ctx, 'y-tick-'+i, 'axis', undefined); try {
      const v = log ? Math.pow(maxY, i / 4) : maxY * i / 4, y = Y(v);
      ctx.save(); ctx.globalAlpha *= window.EXPLAIN.parts.progress(o.p); ctx.strokeStyle = F.rgba(C.blueLt, 0.2); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, v >= 10000 ? Math.round(v / 1024) + 'K' : String(Math.round(v * 10) / 10), x0 - 16, y + 12, o, { align: 'right' })));
    } finally { window.EXPLAIN.parts.end(_partC1863); } }
    for (let i = 0; i <= 4; i++) { const _partC2306 = window.EXPLAIN.parts.begin(ctx, 'x-tick-'+i, 'axis', undefined); try {
      const n = Math.round(minN + (maxN - minN) * i / 4);
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, String(Math.round(n * 10) / 10), X(n), 635, o, { align: 'center' })));
    } finally { window.EXPLAIN.parts.end(_partC2306); } }
    window.EXPLAIN.parts.leaf(ctx, "n", 'label', () => (H.text(ctx, 'n', 895, 635, o)));
    window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x0, y0 + 4], [x0, y1 - 12]], window.EXPLAIN.parts.progress(o.p)))); window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x0 - 4, y0], [x1 + 12, y0]], window.EXPLAIN.parts.progress(o.p))));
    curves.forEach((curve, i) => { const _partC2635 = window.EXPLAIN.parts.begin(ctx, curve.id, 'region', undefined); try {
      const p = window.EXPLAIN.parts.progress(H.part(o, i, curves.length)), points = []; let last, clipped = false;
      const stop = minN + (maxN - minN) * F.ease.out(p);
      for (let j = 0; j <= 160; j++) {
        const n = minN + (stop - minN) * j / 160, v = curve.f(n), point = [X(n), Y(v)];
        if (v > maxY) {
          if (last) { const u = (y1 - last[1]) / (point[1] - last[1]); points.push([F.lerp(last[0], point[0], u), y1]); }
          clipped = true; break;
        }
        points.push(point); last = point;
      }
      ctx.save(); ctx.globalAlpha *= o.highlight && !window.EXPLAIN.parts.hot(null, !(o.highlight !== curve.id)) ? 0.3 : 1;
      ctx.strokeStyle = curve.color; ctx.lineWidth = window.EXPLAIN.parts.hot(null, o.highlight === curve.id) ? 5 : 3.5; ctx.setLineDash(curve.dash);
      if (p > 0 && points.length > 1) { ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, points))); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      ctx.setLineDash([]);
      if (clipped && points.length) { const q = points[points.length - 1]; window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[q[0], y1 + 16], [q[0], y1 - 8]], p, curve.color))); }
      const sampleN = minN + (stop - minN) * F.mod(o.t / 8, 1), value = curve.f(sampleN);
      if (p > 0 && value <= maxY) { ctx.fillStyle = curve.color; ctx.beginPath(); ctx.arc(X(sampleN), Y(value), 5, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); }
      ctx.restore();
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, curve.label, 965, 237 + i * 60, Object.assign({}, o, { p }), { color: curve.color })));
      ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = curve.color; ctx.lineWidth = 4; ctx.setLineDash(curve.dash); ctx.beginPath(); ctx.moveTo(912, 225 + i * 60); ctx.lineTo(950, 225 + i * 60); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
    } finally { window.EXPLAIN.parts.end(_partC2635); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, log ? 'Log base 2; K = 1024. Big-O is an asymptotic upper bound, not an equality.' : 'Log base 2. Near the axis, slow growth is compressed; use the log view.', o)));
    H.end(ctx);
  }
  H.register('langBigO', { draw, curves, value: (id, n) => { const c = curves.find((q) => q.id === id); return c && n > 0 ? c.f(n) : NaN; } });
})();
