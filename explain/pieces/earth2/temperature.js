/* EXPLAIN.temperature.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'averages'|'annual'}). Highlights: first, second, annual.
   Dated global mean surface temperature estimates relative to 1850–1900.
   Defaults: IPCC AR6 (2021) periods 2001–2020 and 2011–2020; WMO (2024)
   single year 2023. These are NOT current-year values. records exposes values
   and published bounds. The two averaging periods overlap, not independent.
   No invented annual series; use earthChart with a sourced series for that. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  const records = [
    { id: 'first', label: '2001–2020', value: 0.99, low: 0.84, high: 1.10, source: 'IPCC AR6 WG1 SPM A.1.2 (2021)' },
    { id: 'second', label: '2011–2020', value: 1.09, low: 0.95, high: 1.20, source: 'IPCC AR6 WG1 SPM A.1.2 (2021)' },
    { id: 'annual', label: '2023', value: 1.45, low: 1.33, high: 1.57, source: 'WMO State of the Global Climate 2023 (2024)' },
  ];
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const annual = o.mode === 'annual';
    K.scope(ctx,O.heading,() => (H.heading(ctx, annual ? 'Global temperature • a single year differs' : 'Global temperature • dated period averages', q)));
    K.scope(ctx,O.text,() => (H.text(ctx, 'Temperature anomaly (°C) relative to 1850–1900', 150, 141, pr(q.p || bd(q.p)), { color: C.textDim })));
    const S = EXPLAIN.earthChart.draw(ctx, null, { p: pr(q.p || bd(q.p)), labels: q.labels,
      box: [180, 240, 970, 310], xDomain: [0, 1], yDomain: [0, 1.8],
      yTicks: [[0, '0'], [0.5, '+0.5'], [1, '+1.0'], [1.5, '+1.5']] });
    const data = annual ? [records[1], records[2]] : records.slice(0, 2), xs = [475, 900];
    data.forEach((d, i) => { return K.scope(ctx,{id:d.id,kind:'row',naming:'legacy'},() => {
      const bp = pr(F.stagger(pr(q.p || bd(q.p)), i, 2)); if (bp <= 0) return;
      ctx.save(); ctx.globalAlpha *= F.ease.out(bp);
      // Fade/reveal at the final value; the animation never teaches a false number.
      const x = xs[i], y = S.y(d.value), color = H.color(o,d.id,d.id === 'annual' ? C.blue : C.teal);
      K.box(ctx,{x:x - 77,y,w:154,h:S.y(0) - y,fill:F.rgba(color,0.8),radius:15,isolate:false,part:O.box});
      K.path(ctx,{points:[[x, S.y(d.low)], [x, S.y(d.high)]],stroke:F.rgba(C.text,0.88 + 0.12 * Math.sin(q.t * 1.4 + i)),dash:[],part:O.line});
      for (const end of [d.low, d.high]) K.path(ctx,{points:[[x - 22, S.y(end)], [x + 22, S.y(end)]],stroke:F.rgba(C.text,1),dash:[],part:O.line});
      {
        K.scope(ctx,O.text,() => (H.text(ctx, '+' + d.value.toFixed(2) + '°C', x, S.y(d.high) - 25, bp, { size: 42, align: 'center' })));
        K.scope(ctx,O.text,() => (H.text(ctx, d.label, x, 596, bp, { align: 'center' })));
      }
      ctx.restore();
    }); });
    {
      K.scope(ctx,O.text,() => (H.text(ctx, annual ? 'Decade mean' : '20-year mean', xs[0], 204, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim })));
      K.scope(ctx,O.text,() => (H.text(ctx, annual ? 'Single year' : 'Decade mean', xs[1], 204, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim })));
    }
    K.scope(ctx,O.note,() => (H.note(ctx, annual ? ['Sources: IPCC AR6 (2021); WMO, Global Climate 2023 (2024).',
      'Whiskers: published uncertainty • one year is not a long-term level.'] : ['IPCC AR6 (2021) • whiskers show assessed very likely ranges.',
      'Overlapping periods • +1.09°C rounds to about +1.1°C.'], q)));
    });
  }
  K.register('temperature',{ draw, records });
})();
