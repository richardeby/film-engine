/* EXPLAIN.temperature.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'averages'|'annual'}). Highlights: first, second, annual.
   Dated global mean surface temperature estimates relative to 1850–1900.
   Defaults: IPCC AR6 (2021) periods 2001–2020 and 2011–2020; WMO (2024)
   single year 2023. These are NOT current-year values. records exposes values
   and published bounds. The two averaging periods overlap, not independent.
   No invented annual series; use earthChart with a sourced series for that. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const records = [
    { id: 'first', label: '2001–2020', value: 0.99, low: 0.84, high: 1.10, source: 'IPCC AR6 WG1 SPM A.1.2 (2021)' },
    { id: 'second', label: '2011–2020', value: 1.09, low: 0.95, high: 1.20, source: 'IPCC AR6 WG1 SPM A.1.2 (2021)' },
    { id: 'annual', label: '2023', value: 1.45, low: 1.33, high: 1.57, source: 'WMO State of the Global Climate 2023 (2024)' },
  ];
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const annual = o.mode === 'annual';
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, annual ? 'Global temperature • a single year differs' : 'Global temperature • dated period averages', q)));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Temperature anomaly (°C) relative to 1850–1900', 150, 141, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
    const S = EXPLAIN.earthChart.draw(ctx, null, { p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), labels: q.labels,
      box: [180, 240, 970, 310], xDomain: [0, 1], yDomain: [0, 1.8],
      yTicks: [[0, '0'], [0.5, '+0.5'], [1, '+1.0'], [1.5, '+1.5']] });
    const data = annual ? [records[1], records[2]] : records.slice(0, 2), xs = [475, 900];
    data.forEach((d, i) => { return H.scope(ctx, d.id, 'row', () => {
      const bp = window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i, 2)); if (bp <= 0) return;
      ctx.save(); ctx.globalAlpha *= F.ease.out(bp);
      // Fade/reveal at the final value; the animation never teaches a false number.
      const x = xs[i], y = S.y(d.value), color = H.color(o, d.id, d.id === 'annual' ? C.blue : C.teal);
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, x - 77, y, 154, S.y(0) - y, color, 0.8, 15)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, S.y(d.low)], [x, S.y(d.high)]], C.text, 3, 0.88 + 0.12 * Math.sin(q.t * 1.4 + i))));
      for (const end of [d.low, d.high]) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 22, S.y(end)], [x + 22, S.y(end)]], C.text, 3)));
      {
        H.leaf(ctx, "text", 'label', () => (H.text(ctx, '+' + d.value.toFixed(2) + '°C', x, S.y(d.high) - 25, bp, { size: 42, align: 'center' })));
        H.leaf(ctx, "text", 'label', () => (H.text(ctx, d.label, x, 596, bp, { align: 'center' })));
      }
      ctx.restore();
    }); });
    {
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, annual ? 'Decade mean' : '20-year mean', xs[0], 204, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim })));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, annual ? 'Single year' : 'Decade mean', xs[1], 204, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim })));
    }
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, annual ? ['Sources: IPCC AR6 (2021); WMO, Global Climate 2023 (2024).',
      'Whiskers: published uncertainty • one year is not a long-term level.'] : ['IPCC AR6 (2021) • whiskers show assessed very likely ranges.',
      'Overlapping periods • +1.09°C rounds to about +1.1°C.'], q)));
    ctx.restore();
  }
  H.register('temperature', { draw, records });
})();
