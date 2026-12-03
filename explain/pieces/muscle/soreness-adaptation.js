/* EXPLAIN.sorenessAdaptation.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     repeated:false|true,hours:0..168,highlight:'first'|'repeat',series})
   Qualitative soreness curves aligned to EACH bout's onset, not two bouts
   separated by 7 days. Repeated-bout delay is intentionally unspecified.
   series may replace [{id,color,dash,points:[[hours,soreness],...]}].
   DOMS onset often 12-24 h, peak often 24-72 h; neither curve diagnoses injury.
   No implication that soreness measures damage, training quality or growth. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  function series(repeated) {
    const a = [{ id: 'first', color: C.coral, points: [[0, 0], [6, 0.015], [12, 0.12], [24, 0.55], [48, 0.9], [72, 0.7], [96, 0.36], [120, 0.13], [144, 0.04], [168, 0]] }];
    if (repeated) a.push({ id: 'repeat', color: C.tealLt, dash: [12, 7], points: [[0, 0], [6, 0], [12, 0.03], [24, 0.17], [48, 0.3], [72, 0.21], [96, 0.09], [120, 0.025], [144, 0], [168, 0]] });
    return a;
  }
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), repeated = !!o.repeated;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, repeated ? 'Soreness and the repeated-bout effect' : 'Delayed-onset muscle soreness (DOMS)',
      repeated ? 'Relative soreness: a later, similar bout often causes less' : 'Relative soreness after unfamiliar exercise; often eccentric', o)));
    const b = { x: 100, y: 302, w: 1060, h: 195 };
    window.EXPLAIN.parts.leaf(ctx, "peak-window", 'region', () => (H.part(ctx, p, 0, 2, 400, 400, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, b.x + b.w * 24 / 168, b.y, b.w * 48 / 168, b.h, C.dusk, 10, 0.38)));
    })));
    const plot = H.chart(ctx, b, Object.assign({}, o, {
      series: Array.isArray(o.series) ? o.series : series(repeated), xDomain: [0, 168], yDomain: [0, 1],
      xTicks: [0, 24, 48, 72, 120, 168].map(h => ({ value: h, label: h === 0 ? '0' : h + ' h' })),
      xLabel: repeated ? (o.labels === false ? "Hours after each bout" : 'Hours after each bout (onsets aligned)') : 'Hours after unfamiliar exercise',
      cursor: F.clamp(H.num(o.hours, H.time(o) * 24), 0, 168)
    }));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "first", () => (H.call(ctx, o, plot.X(12), plot.Y(0.12), 60, 165, repeated ? 'First unfamiliar bout' : 'Often starts', repeated ? 'Larger response' : '~12–24 hours', C.coral, 0, 3)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "first", () => (H.call(ctx, o, plot.X(48), plot.Y(0.9), 495, 165, 'Often peaks', '~24–72 hours', C.coral, 1, 3)));
    window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.call(ctx, o, plot.X(repeated ? 72 : 144), plot.Y(repeated ? 0.21 : 0.04), 918, 165,
      repeated ? 'Later similar bout' : 'Usually eases', repeated ? 'Smaller response' : 'Over several days', repeated ? C.tealLt : C.coral, 2, 3)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, repeated ? ['Simplified comparison, not a fixed reduction or recovery schedule.', 'Adaptation has several causes; soreness does not measure growth.']
      : ['Timing varies; DOMS is not caused by lingering lactate.', 'Simplified curve; soreness does not measure muscle growth.'], o)));
    H.end(ctx);
  }
  EX.sorenessAdaptation = { draw, series };
  window.EXPLAIN.parts.attach(EX.sorenessAdaptation,'sorenessAdaptation',2); EX.pieces.sorenessAdaptation = EX.sorenessAdaptation;
})();
