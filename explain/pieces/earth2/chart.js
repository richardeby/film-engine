/* EXPLAIN.earthChart.draw(ctx,V,o): reusable linear chart, no topic assumptions.
   Common {p,t,alpha,labels,highlight}; o={box:[x,y,w,h],xDomain:[min,max],
   yDomain:[min,max],xTicks:[[value,label]],yTicks:[[value,label]],
   series:[{id,points:[[x,y]|null,...],color,width,dash}],cursor:0..1}.
   Null/invalid points break lines. Values are clipped to box. No smoothing or
   extrapolation; reveal draws the actual values, never scales values from zero.
   scales(o) -> {x(value),y(value),box}; no data loaded or invented here. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  function scales(o = {}) {
    const b = Array.isArray(o.box) && o.box.length === 4 && o.box.every(Number.isFinite) && o.box[2] > 0 && o.box[3] > 0
      ? o.box : [150, 200, 980, 340];
    const domain = (d) => Array.isArray(d) && d.length === 2 && d.every(Number.isFinite) && d[1] > d[0] ? d : [0, 1];
    const xd = domain(o.xDomain), yd = domain(o.yDomain);
    return { box: b, x: (v) => b[0] + (v - xd[0]) / (xd[1] - xd[0]) * b[2],
      y: (v) => b[1] + b[3] - (v - yd[0]) / (yd[1] - yd[0]) * b[3] };
  }
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const S = scales(o), [x, y, w, h] = S.box;
    H.leaf(ctx, "box", 'region', () => (H.box(ctx, x, y, w, h, C.ink, 0.34)));
    for (const tick of Array.isArray(o.yTicks) ? o.yTicks : []) {
      if (!Array.isArray(tick) || !Number.isFinite(tick[0])) continue;
      const py = S.y(tick[0]); if (py < y || py > y + h) continue;
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, py], [x + w, py]], C.blueLt, 1.5, 0.17)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, tick[1], x - 20, py + 12, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'right', color: C.textDim })));
    }
    for (const tick of Array.isArray(o.xTicks) ? o.xTicks : []) {
      if (!Array.isArray(tick) || !Number.isFinite(tick[0])) continue;
      const px = S.x(tick[0]); if (px < x || px > x + w) continue;
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[px, y], [px, y + h]], C.blueLt, 1.5, 0.1)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, tick[1], px, y + h + 44, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim })));
    }
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y], [x, y + h], [x + w, y + h]], C.blueLt, 2, 0.65)));
    ctx.save(); ctx.beginPath(); ctx.rect(x - 1, y - 1, w + 2, h + 2); if (!EXPLAIN.parts.enabled(ctx)) ctx.clip();
    const list = Array.isArray(o.series) ? o.series : [];
    list.forEach((s, i) => { return H.scope(ctx, (s && s.id || "series-" + i), 'region', () => {
      if (!s || !Array.isArray(s.points)) return;
      const reveal = F.ease.out(window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i, list.length, 0.25)));
      const color = H.color(o, s.id, s.color || C.tealLt), groups = []; let group = [];
      const flush = () => { if (group.length) groups.push(group); group = []; };
      for (const a of s.points) {
        if (!Array.isArray(a) || !Number.isFinite(a[0]) || !Number.isFinite(a[1])) { flush(); continue; }
        group.push([S.x(a[0]), S.y(a[1])]);
      }
      flush();
      ctx.save(); ctx.beginPath(); ctx.rect(x, y - 1, w * reveal, h + 2); if (!EXPLAIN.parts.enabled(ctx)) ctx.clip();
      for (const g of groups) {
        if (EXPLAIN.parts.enabled(ctx)) {for (const run of H.clipRuns(g,[x,y-1,w*reveal,h+2])) H.leaf(ctx, "line", 'edge', () => (H.line(ctx,run,color,Math.max(1,H.num(s.width,4)),1,Array.isArray(s.dash)?s.dash:[])));} else H.leaf(ctx, "line", 'edge', () => (H.line(ctx, g, color, Math.max(1, H.num(s.width, 4)), 1, Array.isArray(s.dash) ? s.dash : [])));
        if (g.length === 1 && (!EXPLAIN.parts.enabled(ctx) || g[0][0]>=x && g[0][0]<=x+w*reveal && g[0][1]>=y-1 && g[0][1]<=y+h+1)) H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, g[0][0], g[0][1], 4, color)));
      }
      ctx.restore();
    }); });
    if (Number.isFinite(o.cursor)) {
      const px = x + F.clamp(o.cursor) * w;
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[px, y], [px, y + h]], C.coral, 2, 0.55 + 0.15 * Math.sin(q.t * 2), [6, 8])));
    }
    ctx.restore(); ctx.restore(); return S;
  }
  H.register('earthChart', { draw, scales });
})();
