/* [coin-lab] EXPLAIN.coinSupply.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'subsidy'|'cumulative'='subsidy'}). highlight: data-point index.
   subsidy(height) -> integer satoshis; issued(blockCount) -> maximum scheduled
   satoshis in blocks 0..blockCount-1. Neither is actual spendable circulation.
   EXPLAIN.coinSupply.chart(ctx,V,{p,t,labels,alpha,highlight,data:[{x,y,label}],
     step:false,xMax,maxY,title,xLabel,yLabel,footnote}) is a reusable chart for
   2..12 ascending finite x values and nonnegative y. Quantitative axes start
   y at ZERO; step bars have true relative heights, no inflated final subsidy.
   Invalid chart data gets an error panel. Lines build on; values never tween. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers,K=window.EXPLAIN.kit;
  const INTERVAL = 210000, SAT = 100000000;
  function subsidy(height) {
    if (!Number.isSafeInteger(height) || height < 0) return 0;
    const era = Math.floor(height / INTERVAL);
    return era >= 33 ? 0 : Math.floor(50 * SAT / Math.pow(2, era));
  }
  function issued(blockCount) {
    if (!Number.isSafeInteger(blockCount) || blockCount <= 0) return 0;
    let sum = 0, left = blockCount;
    for (let era = 0; era < 33 && left > 0; era++) {
      const count = Math.min(INTERVAL, left);
      sum += count * subsidy(era * INTERVAL); left -= count;
    }
    return sum;
  }
  const compact = n => n !== 0 && (Math.abs(n) < 0.001 || Math.abs(n) >= 1e9) ? n.toExponential(1)
    : Math.abs(n) >= 1e6 ? H.fmt(n / 1e6, 2) + 'm' : Math.abs(n) >= 1e3 ? H.fmt(n / 1e3, 1) + 'k' : H.fmt(n);
  function plot(ctx, s, o) {
    const d = o.data;
    if (!Array.isArray(d) || d.length < 2 || d.length > 12 || !d.every((v, i) => v && Number.isFinite(v.x) && Number.isFinite(v.y) && v.y >= 0 && (!i || v.x > d[i - 1].x))) {
      H.words(ctx, s, 'Chart needs 2-12 ordered, finite data points.', 640, 360, { align: 'center', color: C.coral }); return;
    }
    const xmin = d[0].x, xmax = Math.max(d[d.length - 1].x, K.num(o.xMax, d[d.length - 1].x));
    if (!Number.isFinite(xmax - xmin)) {
      H.words(ctx, s, 'Chart x range is too large.', 640, 360, { align: 'center', color: C.coral }); return;
    }
    const peak = Math.max(...d.map(v => v.y), K.num(o.maxY)), ymax = peak > 0 ? peak : 1;
    const X = x => 220 + (x - xmin) / (xmax - xmin) * 970, Y = y => 540 - y / ymax * 270;
    window.EXPLAIN.parts.part(ctx,String("axes"),'region',()=> (H.item(ctx, s, 700, 405, 0, 4, () => {
      [0, ymax / 2, ymax].forEach(value => { return window.EXPLAIN.parts.part(ctx,String(value),'group',()=>{
        H.line(ctx, [[220, Y(value)], [1190, Y(value)]], F.rgba(C.blueLt, 0.2), 2);
        H.words(ctx, s, compact(value), 193, Y(value) + 12, { align: 'right', color: C.textDim });
      }); });
      H.line(ctx, [[220, 258], [220, 540], [1202, 540]], C.blueLt, 3);
    })));
    if (o.step) d.forEach((point, i) => { return window.EXPLAIN.parts.part(ctx,String('point-'+point.x),'group',()=>{
      const x = X(point.x), end = i + 1 < d.length ? X(d[i + 1].x) : X(xmax), y = Y(point.y);
      H.item(ctx, s, (x + end) / 2, 540, i, d.length, () => {
        H.rect(ctx, x, y, Math.max(0, end - x), 540 - y, F.rgba(window.EXPLAIN.parts.hot(null,i === o.highlight) ? C.amber : C.teal, 0.30), 0);
        H.line(ctx, [[x, y], [end, y]], window.EXPLAIN.parts.hot(null,i === o.highlight) ? C.amber : C.tealLt, 4);
        if (i) H.line(ctx, [[x, Y(d[i - 1].y)], [x, y]], C.tealLt, 4);
        H.words(ctx, s, compact(point.y), (x + end) / 2, y - 20, { align: 'center', color: window.EXPLAIN.parts.hot(null,i === o.highlight) ? C.amber : C.text });
      });
    }); });
    else {
      const pts = d.map(v => [X(v.x), Y(v.y)]), p = F.ease.out(window.EXPLAIN.parts.progress(H.grow(s, 1, 3)));
      if (p > 0) H.line(ctx, F.sub(F.poly(pts), 0, p), C.tealLt, 5);
      d.forEach((point, i) => window.EXPLAIN.parts.part(ctx,String('point-'+point.x),'group',()=> (H.item(ctx, s, X(point.x), Y(point.y), i, d.length, () => {
        H.dot(ctx, X(point.x), Y(point.y), window.EXPLAIN.parts.hot(null,i === o.highlight) ? 8 : 5, window.EXPLAIN.parts.hot(null,i === o.highlight) ? C.amber : C.tealLt);
        if (window.EXPLAIN.parts.hot(null,i === o.highlight)) window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx, X(point.x), Y(point.y), 30, C.amber, 0.2 + 0.05 * Math.sin(s.t * 2))));
      }))));
    }
    const ticks = o.ticks || (d.length <= 5 ? d : [d[0], d[Math.floor(d.length / 2)], d[d.length - 1]]);
    ticks.forEach(point => window.EXPLAIN.parts.part(ctx,String('tick-'+point.x),'axis',()=> (H.words(ctx, s, H.short(point.label, compact(point.x), 12), X(point.x), 586, { align: 'center', color: C.textDim }))));
    H.words(ctx, s, o.xLabel || 'x', 705, 627, { align: 'center', color: C.textDim });
    if (o.yLabel) H.nameCall(ctx, s, 220, 270, 56, 184, H.short(o.yLabel, 'y', 20));
  }
  function chart(ctx, V, o = {}) {
    H.draw(ctx, V, o, s => {
      H.heading(ctx, s, H.short(o.title, 'Data chart', 44));
      plot(ctx, s, o);
      H.footer(ctx, s, H.short(o.footnote, 'Schematic chart; data supplied by the scene.', 66));
    });
  }
  function draw(ctx, V, o = {}) {
    H.draw(ctx, V, o, s => {
      if (o.mode === 'cumulative') {
        H.heading(ctx, s, 'Bitcoin: issuance approaches a limit', 'Maximum scheduled issuance, including the genesis subsidy');
        const data = Array.from({ length: 9 }, (_, i) => ({ x: i * INTERVAL, y: issued(i * INTERVAL) / SAT }));
        plot(ctx, s, { data, maxY: 21e6, xMax: 8 * INTERVAL, xLabel: 'Block count', yLabel: 'BTC issued', highlight: o.highlight });
        window.EXPLAIN.parts.part(ctx,String("cap"),'region',()=> (H.item(ctx, s, 700, 270, 2, 3, () => {
          ctx.save(); ctx.setLineDash([8, 9]); H.line(ctx, [[220, 270], [1190, 270]], C.coral, 3); ctx.restore();
        })));
        H.callout(ctx, s, 1140, 270, 1224, 184, 'Near 21 million', undefined, 'left', C.coral);
        H.footer(ctx, s, 'Scheduled cap, not spendable supply; lost/unclaimed coins differ.');
      } else {
        H.heading(ctx, s, 'Bitcoin: the subsidy halves', 'A halving every 210,000 blocks; fees are separate');
        const data = Array.from({ length: 5 }, (_, i) => ({ x: i * INTERVAL, y: subsidy(i * INTERVAL) / SAT }));
        plot(ctx, s, { data, step: true, xMax: 5 * INTERVAL, maxY: 50, xLabel: 'Block height', yLabel: 'BTC per block', highlight: window.EXPLAIN.parts.hot(null,o.highlight === undefined) ? 4 : o.highlight });
        H.footer(ctx, s, '3.125 BTC from block 840,000 (April 2024); later halvings follow.');
      }
    });
  }
  H.register('coinSupply', { draw, chart, subsidy, issued, INTERVAL, SAT, anchor: (name, V) => H.anchor(name === 'cap' ? [1140, 270] : [1093, 523.125], V) });
})();
