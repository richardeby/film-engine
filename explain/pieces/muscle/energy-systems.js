/* EXPLAIN.energySystems.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     seconds:0..300,highlight:'pcr'|'glycolytic'|'oxidative',series})
   series may replace the example with [{id,color,points:[[seconds,rate],...]}].
   Rates are arbitrary qualitative units, not percentages or measured data.
   plotTime(s)=log(1+s); nonlinear elapsed-time axis is explicitly labelled.
   Default cursor seconds follows t, clamped to 0..300. Data never oscillates.
   All pathways overlap; no hard 10 s or 2 min cutoffs. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  const DATA = [
    { id: 'pcr', color: C.amber, points: [[0, 1], [2, 0.96], [5, 0.7], [10, 0.35], [20, 0.12], [30, 0.06], [60, 0.03], [120, 0.02], [300, 0.01]] },
    { id: 'glycolytic', color: C.coral, points: [[0, 0.08], [2, 0.25], [5, 0.55], [10, 0.74], [20, 0.82], [30, 0.78], [60, 0.59], [120, 0.35], [180, 0.23], [300, 0.16]] },
    { id: 'oxidative', color: C.tealLt, points: [[0, 0.09], [2, 0.15], [5, 0.24], [10, 0.37], [20, 0.55], [30, 0.65], [60, 0.78], [120, 0.85], [300, 0.89]] }
  ];
  const plotTime = s => Math.log1p(Math.max(0, H.num(s)));
  const series = () => DATA.map(s => ({ id: s.id, color: s.color, points: s.points.map(q => q.slice()) }));
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), sec = F.clamp(H.num(o.seconds, H.time(o)), 0, 300);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'Overlapping energy systems', 'Relative ATP supply rate • schematic, overlapping pathways', o)));
    const source = Array.isArray(o.series) ? o.series : series();
    const data = source.filter(s => s && typeof s === 'object').map(s => Object.assign({}, s,
      { points: H.cleanPoints(s.points).map(q => [plotTime(q[0]), q[1]]) }));
    const plot = H.chart(ctx, { x: 100, y: 302, w: 1060, h: 195 }, Object.assign({}, o, {
      xDomain: [0, plotTime(300)], yDomain: [0, 1.05], series: data,
      cursor: plotTime(sec), xTicks: [0, 10, 30, 120, 300].map(s => ({ value: plotTime(s), label: s < 60 ? s + ' s' : s / 60 + ' min' })),
      xLabel: 'Time since effort began • nonlinear axis'
    }));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "pcr", () => (H.call(ctx, o, plot.X(plotTime(4)), plot.Y(0.8), 60, 166, 'Phosphocreatine', 'High early (~10 s)', C.amber, 0, 3)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "glycolytic", () => (H.call(ctx, o, plot.X(plotTime(20)), plot.Y(0.82), 472, 166, 'Glycolytic', 'Up to ~2 min*', C.coral, 1, 3)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "oxidative", () => (H.call(ctx, o, plot.X(plotTime(180)), plot.Y(0.87), 912, 166, 'Oxidative', 'Builds; continues', C.tealLt, 2, 3)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['*Rough guides for hard efforts, not switch-over times.', 'Simplified curves; effort, fitness and task change the balance.'], o)));
    H.end(ctx);
  }
  EX.energySystems = { draw, series, plotTime };
  window.EXPLAIN.parts.attach(EX.energySystems,'energySystems',2); EX.pieces.energySystems = EX.energySystems;
})();
