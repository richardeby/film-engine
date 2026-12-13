/* EXPLAIN.businessCycle.draw(ctx,V,{p,t,labels,highlight,u,data:[100,108,116,
   111,104,110,119],peakIndex:2,troughIndex:4}). Equally spaced schematic times;
   data are illustrative real-output indices. u moves a marker across time.
   highlight: expansion | peak | recession | trough. calculate(o) validates
   a rising/falling/rising path. This is a phase diagram, not a recession test.
   The curve is piecewise linear to avoid invented spline turning points. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const data = o.data === undefined ? [100, 108, 116, 111, 104, 110, 119] : o.data;
    const peak = K.num(o.peakIndex, 2), trough = K.num(o.troughIndex, 4);
    if (!Array.isArray(data) || data.length < 5 || data.length > 100 || !data.every((v) => Number.isFinite(v) && v > 0) ||
      !Number.isInteger(peak) || !Number.isInteger(trough) || peak < 1 || trough <= peak || trough >= data.length - 1)
      return { valid: false, reason: 'Provide a positive series with internal peak and trough.' };
    if (!data.every((v, i) => i === 0 || ((i <= peak || i > trough) ? v > data[i - 1] : v < data[i - 1])))
      return { valid: false, reason: 'This phase diagram needs a rise, a fall, then a rise.' };
    const time = K.unit(o.u) * (data.length - 1), k = Math.min(data.length - 2, Math.floor(time));
    return { valid: true, data, peak, trough, time, value: F.lerp(data[k], data[k + 1], time - k) };
  }
  function draw(ctx, V, o = {}) {
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'The business cycle', m.reason);
    if (!H.begin(ctx, V, o, 'The business cycle', 'Schematic real activity over time; cycles are irregular')) return;
    const lo = Math.min(...m.data), hi = Math.max(...m.data), span = Math.max(1, hi - lo);
    const g = H.axes(ctx, { x: 140, y: 265, w: 1000, h: 245, xmin: 0, xmax: m.data.length - 1,
      ymin: lo - span * 0.3, ymax: hi + span * 0.25, xticks: [], yticks: [] }, o);
    H.text(ctx, 'Real output (index)', 56, 224, o); H.text(ctx, (o.labels === false ? 'Time' : 'Time (schematic)'), 920, 642, o);
    window.EXPLAIN.parts.fragment(ctx,"recession",'region',null,()=>{ctx.save(); ctx.globalAlpha *= F.ease.out(window.EXPLAIN.parts.progress(H.part(o, 1, 3)));
    ctx.fillStyle = F.rgba(C.coral, H.on(o, 'recession') ? 0.16 : 0.06);
    window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fillRect(g.X(m.peak), 265, g.X(m.trough) - g.X(m.peak), 245))); ctx.restore();});
    window.EXPLAIN.parts.fragment(ctx,String('output'),'region',null,()=> (H.series(ctx, g, m.data.map((v, i) => [i, v]), C.tealLt, o)));
    const peak = g.point(m.peak, m.data[m.peak]), trough = g.point(m.trough, m.data[m.trough]);
    window.EXPLAIN.parts.fragment(ctx,String('peak'),'mark',null,()=> (H.dot(ctx, peak, C.amber, o, H.on(o, 'peak')))); window.EXPLAIN.parts.fragment(ctx,String('trough'),'mark',null,()=> (H.dot(ctx, trough, C.coral, o, H.on(o, 'trough'))));
    window.EXPLAIN.parts.fragment(ctx,String('current'),'mark',null,()=> (H.dot(ctx, g.point(m.time, m.value), C.amber, o, true)));
    window.EXPLAIN.parts.fragment(ctx,String("peak"),'mark',null,()=> (H.callout(ctx, peak, 420, 192, 'Peak', null, o)));
    window.EXPLAIN.parts.fragment(ctx,String("recession"),'mark',null,()=> (H.callout(ctx, g.point((m.peak + m.trough) / 2, (m.data[m.peak] + m.data[m.trough]) / 2), 780, 214, 'Recession', null, o, C.coral)));
    window.EXPLAIN.parts.fragment(ctx,String("trough"),'mark',null,()=> (H.callout(ctx, trough, 690, 575, 'Trough', null, o, C.coral)));
    window.EXPLAIN.parts.fragment(ctx,String("expansion"),'mark',null,()=> (H.callout(ctx, g.point(m.peak / 2, m.data[Math.floor(m.peak / 2)]), 56, 575, 'Expansion', null, o, H.on(o, 'expansion') ? C.coral : C.tealLt)));
    H.end(ctx, o, 'Recession means a broad activity decline, not just this curve.');
  }
  K.register('businessCycle', { draw, calculate });
})();
