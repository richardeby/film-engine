/* EXPLAIN.numberLine.draw(ctx,V,{p,t,labels,highlight,alpha,min:-2,max:4,
   ticks:[-2,-1,0,1,2,3,4],points:[{value,label,lane:0|1|2}],cursor}).
   highlight is a point index. Points outside the finite viewport are omitted.
   Up to 12 points; lane is a caller-controlled label track, not a data value. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  const defaults = [{ value: -1, label: '−1', lane: 0 }, { value: 0.5, label: '1/2', lane: 1 }, { value: Math.SQRT2, label: '√2', lane: 0 }, { value: Math.PI, label: 'π', lane: 1 }];
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return;
    const min = H.num(o.min, -2), max = Math.max(min + 0.001, H.num(o.max, 4));
    const X = x => 130 + (x - min) / (max - min) * 1020;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Every real number has a place', 'Equal distances represent equal differences.')));
    window.EXPLAIN.parts.part(ctx, 'axis', 'axis', () => (H.group(ctx, s, 0, 2, p => {
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[95, 390], [1190, 390]], window.EXPLAIN.parts.progress(p), { color: C.blueLt, width: 4 })));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[130, 390], [90, 390]], window.EXPLAIN.parts.progress(p), { color: C.blueLt, width: 4 })));
      (Array.isArray(o.ticks) ? o.ticks : [-2, -1, 0, 1, 2, 3, 4]).slice(0, 30).forEach(v => { const _partC1179 = window.EXPLAIN.parts.begin(ctx, 'tick-'+v, 'axis', undefined); try {
        if (!Number.isFinite(v) || v < min || v > max) return;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[X(v), 379], [X(v), 403]], C.blueLt, 3)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, H.fmt(v), X(v), 450, { align: 'center' })));
      } finally { window.EXPLAIN.parts.end(_partC1179); } });
    })));
    const points = Array.isArray(o.points) ? o.points.slice(0, 12) : defaults;
    points.forEach((pt, i) => { const _partC1499 = window.EXPLAIN.parts.begin(ctx, 'point-'+(pt.id==null?pt.value:pt.id), 'node', undefined); try {
      if (!pt || !Number.isFinite(pt.value) || pt.value < min || pt.value > max) return;
      const lane = H.integer(pt.lane, i % 2, 0, 2), x = X(pt.value), ly = [238, 548, 168][lane];
      H.group(ctx, s, i + 1, points.length + 1, () => window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, 390, window.EXPLAIN.parts.hot(null, i === s.highlight) ? C.coral : C.amber, s))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx, s, { x, y: 390, lx: F.clamp(x - 38, 100, 1080), ly, text: String(pt.label === undefined ? H.fmt(pt.value) : pt.label), color: window.EXPLAIN.parts.hot(null, i === s.highlight) ? C.coral : C.amber })));
    } finally { window.EXPLAIN.parts.end(_partC1499); } });
    if (Number.isFinite(o.cursor) && o.cursor >= min && o.cursor <= max) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, X(o.cursor), 390, C.coral, s, 10)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, '√2 and π: exact values; screen positions are approximate.'))); ctx.restore();
  }
  H.register('numberLine', { draw, defaults });
})();
