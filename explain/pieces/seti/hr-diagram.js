/* EXPLAIN.hrDiagram.draw(ctx, V, {p,t,alpha,labels,highlight,mode})
   mode: 'diagram' (default) or 'classes'. Highlight: main, giants,
   supergiants, dwarfs, sun, or O/B/A/F/G/K/M. Log axes, hot to the left.
   EXPLAIN.hrDiagram.point(temperatureK, luminosityInSuns) -> local [x,y].
   Schematic populations, NOT a catalog, evolution track, or star census. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const CLASSES = [
    { id: 'O', range: ['> 30,000', 'K'], color: C.blueLt },
    { id: 'B', range: ['10,000–', '30,000 K'], color: F.mixHex(C.blueLt, C.text, 0.5) },
    { id: 'A', range: ['7,500–', '10,000 K'], color: C.text },
    { id: 'F', range: ['6,000–', '7,500 K'], color: C.amberCore },
    { id: 'G', range: ['5,200–', '6,000 K'], color: F.mixHex(C.amberCore, C.amber, 0.3) },
    { id: 'K', range: ['3,700–', '5,200 K'], color: C.amber },
    { id: 'M', range: ['2,400–', '3,700 K'], color: C.coral },
  ];
  const point = (T, L) => [210 + Math.log(40000 / Math.max(1, H.num(T, 5772))) / Math.log(16) * 640,
    160 + (6 - Math.log10(Math.max(1e-12, H.num(L, 1)))) / 10 * 380];
  const MS = [[38000, 1e5], [30000, 2e4], [18000, 1000], [10000, 50], [7500, 7], [5772, 1], [4000, 0.05], [2800, 0.001]];
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    if (o.mode === 'classes') {
      H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Stellar spectral classes', 'Approximate surface temperatures • hot to cool')));
      CLASSES.forEach((d, i) => { return H.scope(ctx, d.id, 'region', () => {
        const x = 140 + i * 166;
        H.scope(ctx, "star", 'region', () => (H.item(ctx, o, i, 7, x, 290, () => H.leaf(ctx, "star", 'region', () => (H.star(ctx, 0, 0, 42, d.color, o.t, H.hot(o, d.id)))))));
        H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, d.id, x, 198, { size: 54, align: 'center', i, n: 7 })));
        d.range.forEach((line, j) => H.scope(ctx, "row-" + j, 'region', () => (H.content(ctx, o, line, x, 405 + j * 47, { align: 'center', i, n: 7 }))));
      }); });
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[130, 520], [1150, 520]], F.ease.out(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))), { color: C.tealLt })));
      H.leaf(ctx, "Sun: G2 • about 5,772 K", 'label', () => (H.label(ctx, o, 'Sun: G2 • about 5,772 K', 640, 592, { align: 'center' })));
      H.leaf(ctx, "Colours exaggerated; equal icon sizes do not imply equal star sizes.", 'label', () => (H.note(ctx, o, 'Colours exaggerated; equal icon sizes do not imply equal star sizes.')));
    } else {
      H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Hertzsprung–Russell diagram', 'Schematic populations • logarithmic axes')));
      const b = F.ease.out(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[210, 150], [210, 540], [860, 540]], C.blueLt, 3, b)));
      [[1e6, '10⁶'], [1e3, '10³'], [1, '1'], [1e-3, '10⁻³']].forEach(([L, s]) => { return H.scope(ctx, "luminosity-" + L, 'region', () => {
        const y = point(40000, L)[1]; H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[210, y], [850, y]], C.blueLt, 1, 0.14 * b)));
        H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, s, 190, y + 12, { align: 'right' })));
      }); });
      [[40000, '40,000'], [10000, '10,000'], [2500, '2,500']].forEach(([T, s]) => { return H.scope(ctx, "temperature-" + T, 'region', () => {
        const x = point(T, 1)[0]; H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, s, x, 590, { align: 'center' })));
      }); });
      ctx.save(); ctx.translate(68, 380); ctx.rotate(-Math.PI / 2);
      H.reference(ctx, "Luminosity / Sun", 'label', () => (H.content(ctx, o, 'Luminosity / Sun', 0, 0, { align: 'center' }))); ctx.restore();
      H.leaf(ctx, "Surface temperature (K) → cooler", 'label', () => (H.content(ctx, o, 'Surface temperature (K) → cooler', 530, 642, { align: 'center' })));
      const groups = [
        { id: 'main', pts: MS, color: C.tealLt },
        { id: 'giants', pts: [[5200, 80], [4700, 150], [4100, 300], [3700, 600], [3300, 1000]], color: C.amber },
        { id: 'supergiants', pts: [[27000, 1e5], [16000, 1.5e5], [9000, 1.1e5], [5500, 1.7e5], [3600, 1e5]], color: C.blueLt },
        { id: 'dwarfs', pts: [[25000, 0.04], [18000, 0.015], [12000, 0.003], [9000, 0.001]], color: C.text },
      ];
      groups.forEach((g, gi) => { return H.scope(ctx, g.id, 'region', () => {
        const q = window.EXPLAIN.parts.progress(H.build(o, gi, 4)), pts = g.pts.map(d => point(d[0], d[1]));
        if (q <= 0) return;
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(q)), g.color, 26, 0.12)));
        pts.forEach((xy, j) => H.scope(ctx, "point-" + j, 'region', () => (H.item(ctx, Object.assign({}, o, { p: q }), j, pts.length, xy[0], xy[1], () => {
          H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 5, g.color))); if (H.hot(o, g.id)) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 0, 0, 10, C.coral, 0.8)));
        }))));
      }); });
      const sun = point(5772, 1);
      H.scope(ctx, "sun", 'region', () => (H.item(ctx, o, 3, 4, sun[0], sun[1], () => H.reference(ctx, 'sun', 'region', () => (H.star(ctx, 0, 0, 9, C.amber, o.t, H.hot(o, 'sun')))))));
      H.reference(ctx, 'sun', 'label', () => (H.callout(ctx, o, 'sun', sun[0], sun[1], 435, 442, 'Sun', undefined, 'right', 3, 4)));
      H.reference(ctx, 'supergiants', 'label', () => (H.callout(ctx, o, 'supergiants', ...point(5500, 1.7e5), 915, 190, 'Supergiants')));
      H.reference(ctx, 'giants', 'label', () => (H.callout(ctx, o, 'giants', ...point(4100, 300), 915, 300, 'Giants')));
      H.reference(ctx, 'main', 'label', () => (H.callout(ctx, o, 'main', ...point(4000, 0.05), 915, 410, 'Main sequence')));
      H.reference(ctx, 'dwarfs', 'label', () => (H.callout(ctx, o, 'dwarfs', ...point(12000, 0.003), 915, 520, 'White dwarfs')));
      H.leaf(ctx, "Dot size and number are illustrative; this is not an evolution path.", 'label', () => (H.note(ctx, o, 'Dot size and number are illustrative; this is not an evolution path.')));
    }
    ctx.restore();
  }
  EX.hrDiagram = { draw, point, CLASSES }; EX.parts.attach(EX.hrDiagram, "hrDiagram"); EX.pieces.hrDiagram = EX.hrDiagram;
})();
