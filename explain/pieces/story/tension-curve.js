/* EXPLAIN.tensionCurve.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,cursor,
   data:[{x,tension,stakes}],cycleNames:[three labels]}).
   x,tension,stakes normalized 0..1; valid data sorted by x, capped at 64 points.
   highlight: tension|stakes|cycle0..2 (indices 0..4). cursor: story-time 0..1;
   absent = animated reading marker. Original illustrative data, never measured. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const defaults = [
    [0, .12, .08], [.1, .36, .18], [.19, .2, .30], [.32, .56, .30], [.42, .33, .50],
    [.56, .75, .50], [.65, .48, .72], [.81, .96, .90], [.9, .65, .90], [1, .16, .12],
  ].map(([x, tension, stakes]) => ({ x, tension, stakes }));
  function data(raw) {
    if (!Array.isArray(raw)) return defaults;
    const a = raw.filter((q) => q && Number.isFinite(q.x) && Number.isFinite(q.tension) && Number.isFinite(q.stakes))
      .slice(0, 64).map((q) => ({ x: F.clamp(q.x), tension: F.clamp(q.tension), stakes: F.clamp(q.stakes) })).sort((a, b) => a.x - b.x);
    return a.length >= 2 ? a : defaults;
  }
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Tension, stakes and try-fail cycles', 'Illustrative: tension = suspense; stakes = possible loss.')));
    const d = data(s.data), xy = (q, key) => [130 + q.x * 1020, 545 - q[key] * 300];
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[130, 552], [1170, 552]], s.p, C.blueLt)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[130, 552], [130, 233]], s.p, C.blueLt)));
    for (let i = 1; i <= 3; i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[130, 545 - i * 75], [1150, 545 - i * 75]], s.p, F.rgba(C.blueLt, .12), 2)));
    ['stakes', 'tension'].forEach((key, index) => { return window.EXPLAIN.parts.part(ctx, String(key), 'group', () => {
      const p = window.EXPLAIN.parts.progress(H.st(s, index, 2)), pts = d.map((q) => xy(q, key)), h = H.hi(s, key, key === 'tension' ? 0 : 1);
      const col = h ? C.coral : key === 'tension' ? C.amber : C.blueLt;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, p, col, key === 'tension' ? 7 : 4, key === 'stakes' ? [11, 9] : undefined)));
      d.forEach((q, i) => window.EXPLAIN.parts.part(ctx, String('sample-' + i), 'group', () => (window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...xy(q, key), key === 'tension' ? 5 : 3, window.EXPLAIN.parts.progress(H.st(s, i, d.length)), col))))));
      const time = F.clamp(H.num(s.cursor, F.mod(s.t * .08, 1))), x = F.lerp(d[0].x, d[d.length - 1].x, time);
      let j = 0; while (j < d.length - 2 && d[j + 1].x < x) j++;
      const u = F.clamp((x - d[j].x) / (d[j + 1].x - d[j].x || 1));
      const point = xy({ x, [key]: F.lerp(d[j][key], d[j + 1][key], u) }, key);
      if (p >= 1) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...point, 8, p, col, s.t, 1)));
      window.EXPLAIN.parts.leaf(ctx, "label-callout", 'label', () => (H.nameCall(ctx, s, xy(d[key === 'tension' ? Math.min(3, d.length - 1) : d.length - 2], key), key === 'tension' ? 210 : 860, 170,
        key === 'tension' ? 'Tension' : 'Stakes', p, { color: col })));
    }); });
    // Try-fail annotations describe only the built-in example, never arbitrary data.
    if (s.labels && !Array.isArray(s.data)) {
      const cycles = ['Try / setback', 'Try / setback', 'Try / setback'];
      [.19, .42, .65].forEach((x, i) => { return window.EXPLAIN.parts.part(ctx, String('cycle' + i), 'group', () => {
        const p = window.EXPLAIN.parts.progress(H.st(s, i, 3)), px = 130 + x * 1020, h = H.hi(s, 'cycle' + i, i + 2);
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[px, 552], [px, 575]], p, h ? C.coral : C.tealLt, 3)));
        if (s.labels) window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, Array.isArray(s.cycleNames) ? H.str(s.cycleNames[i], cycles[i]) : cycles[i], px, 616, p, { align: 'center', color: h ? C.coral : C.text })));
      }); });
    }
     window.EXPLAIN.parts.leaf(ctx, "label-story-time", 'label', () => (H.text(ctx, 'Story time', 1165, 616, s.p, { align: 'right', color: C.textDim })));
  }); }
  H.register('tensionCurve', draw, { defaults, data });
})();
