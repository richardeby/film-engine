/* EXPLAIN.keeling.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'history'|'season'}). Highlights: co2, baseline, season.
   model(year): schematic interpolation of rounded historical CO2 anchors,
   with an illustrative 6-ppm peak-to-trough seasonal cycle; NOT monthly data.
   Historical window ends in 2022. The 280-ppm line is preindustrial context,
   not a Mauna Loa observation. Use earthChart directly for measured series. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const anchors = [[1958, 315], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2022, 419]];
  function trend(year) {
    year = F.clamp(H.num(year, 1958), 1958, 2022);
    for (let i = 1; i < anchors.length; i++) if (year <= anchors[i][0]) {
      const a = anchors[i - 1], b = anchors[i]; return F.lerp(a[1], b[1], (year - a[0]) / (b[0] - a[0]));
    }
    return 419;
  }
  // Faster spring-to-autumn drawdown, slower autumn-to-spring rise. The
  // schematic extrema are mid-May and mid-September, not a fitted data cycle.
  const seasonal = (year) => {
    const u = F.mod(H.num(year, 0) - 4.5 / 12, 1);
    return u <= 1 / 3 ? 3 * Math.cos(Math.PI * u * 3) : -3 * Math.cos(Math.PI * (u - 1 / 3) * 1.5);
  };
  const model = (year) => trend(year) + seasonal(year);
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const season = o.mode === 'season';
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, season ? 'Keeling curve • the seasonal rhythm' : 'Keeling curve • CO₂ at Mauna Loa', q)));
    if (season) {
      const points = []; for (let m = 0; m <= 120; m++) points.push([m / 10, seasonal(m / 120)]);
      const S = EXPLAIN.earthChart.draw(ctx, null, { p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), t: q.t, labels: q.labels, highlight: o.highlight,
        box: [150, 265, 970, 270], xDomain: [0, 12], yDomain: [-4, 4],
        xTicks: [[0, 'Jan'], [4, 'May'], [8, 'Sep'], [12, 'Jan']], yTicks: [[-3, '−3'], [0, '0'], [3, '+3']],
        series: [{ id: 'season', points, color: C.tealLt }] });
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'CO₂ departure from trend (ppm)', 150, 228, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
      H.reference(ctx, "Northern growing season", 'label', () => (H.call(ctx, q, { x: S.x(6.5), y: S.y(seasonal(6.5 / 12)), lx: 690, ly: 135,
        text: 'Northern growing season', sub: 'Land plants draw down CO₂' })));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Illustrative yearly wiggle • trend removed; timing and size vary.',
        'Respiration and decay return CO₂; fossil fuels drive the long rise.'], q)));
    } else {
      const points = []; for (let m = 0; m <= 768; m++) { const year = 1958 + m / 12; points.push([year, model(year)]); }
      const S = EXPLAIN.earthChart.draw(ctx, null, { p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), t: q.t, labels: q.labels, highlight: o.highlight,
        box: [150, 250, 980, 290], xDomain: [1958, 2022], yDomain: [270, 430],
        xTicks: [[1958, '1958'], [1980, '1980'], [2000, '2000'], [2022, '2022']],
        yTicks: [[280, '280'], [350, '350'], [420, '420']], series: [
          { id: 'baseline', points: [[1958, 280], [2022, 280]], color: C.blueLt, width: 2, dash: [8, 8] },
          { id: 'co2', points, color: C.tealLt, width: 4 }] });
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'CO₂ (ppm)', 150, 219, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
      H.reference(ctx, "1958: about 315 ppm", 'label', () => (H.call(ctx, q, { x: S.x(1958), y: S.y(315), lx: 290, ly: 135, text: '1958: about 315 ppm', color: C.tealLt })));
      H.reference(ctx, "2022: about 419", 'label', () => (H.call(ctx, q, { x: S.x(2022), y: S.y(419), lx: 800, ly: 194, text: '2022: about 419', color: C.tealLt })));
      if (q.labels) H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Preindustrial ≈280 ppm', 530, S.y(280) - 17, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.blueLt })));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Schematic: rounded anchors + illustrative seasonal wiggle.',
        'Basis: Scripps / NOAA CO₂ record • ppm = parts per million, dry air.'], q)));
    }
    ctx.restore();
  }
  H.register('keeling', { draw, anchors, trend, seasonal, model });
})();
