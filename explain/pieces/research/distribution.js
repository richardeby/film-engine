/* EXPLAIN.distribution.draw(ctx,V,{p,t,labels,highlight,data,bins:8,unit:'Value',title}).
   highlight:mean|median|sd|0..bins-1. Histogram and computed mean, median, SAMPLE
   SD (n-1 denominator). Finite data only, <=10000; empty/singleton data handled.
   EXPLAIN.distribution.summarize(data) returns {n,mean,median,sd}. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C, K=EXPLAIN.kit;
  const data = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 7, 9];
  K.register('distribution',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const a = S.data === undefined ? data : H.values(S.data), st = H.stats(a);
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Distribution: centre and spread', S.data === undefined ? 'Histogram of illustrative observations' : 'Histogram of supplied observations')));
    if (!a.length) { K.scope(ctx,{id:"label-no-finite-observations",kind:'label',mode:'leaf'},() => (H.text(ctx, S, 'No finite observations', 100, 320))); return; }
    const b = Math.round(K.number(S.bins,{fallback:8,min:3,max:14})), amin = Math.min(...a), amax = Math.max(...a), span = Math.max(amax - amin, 1);
    const lo = Math.min(amin, st.mean - (st.sd || 0)) - span * 0.12, hi = Math.max(amax, st.mean + (st.sd || 0)) + span * 0.12;
    const map = v => 105 + (v - lo) / (hi - lo) * 680, bins = Array(b).fill(0);
    a.forEach(v => bins[Math.min(b - 1, Math.floor((v - lo) / (hi - lo) * b))]++);
    const max = Math.max(...bins);
    bins.forEach((count, i) => H.item(ctx, S, i, b, 105 + (i + 0.5) * 680 / b, 475, () => {
      if (!count) return; K.scope(ctx,H.scope17,() => (H.box(ctx, 105 + i * 680 / b + 3, 475 - count / max * 220, 680 / b - 6, count / max * 220, H.on(S, i) ? C.coral : C.teal)));
    }));
    K.scope(ctx,H.scope16,() => (H.axis(ctx, S, { x: 105, y: 475, w: 680 }, [[0, K.format(lo,{digits:1})], [0.5, K.format((lo + hi) / 2,{digits:1})], [1, K.format(hi,{digits:1})]], H.str(S.unit, 'Value'))));
    K.scope(ctx,{id:"label-count",kind:'label',mode:'leaf'},() => (H.content(ctx, S, 'Count', 52, 195))); K.scope(ctx,H.scope7,() => (H.content(ctx, S, String(max), 60, 260))); K.scope(ctx,H.scope7,() => (H.content(ctx, S, '0', 60, 477)));
    K.scope(ctx,H.scope9,() => (H.line(ctx, [[map(st.mean), 215], [map(st.mean), 475]], C.amber, 3)));
    K.scope(ctx,H.scope9,() => (H.line(ctx, [[map(st.median), 215], [map(st.median), 475]], C.coral, 3, [8, 6])));
    K.scope(ctx,{id:'label-' + String('mean'),kind:'label'},() => (H.call(ctx, S, 'mean', map(st.mean), 220, 860, 192, 'Mean = ' + K.format(st.mean))));
    K.scope(ctx,{id:'label-' + String('median'),kind:'label'},() => (H.call(ctx, S, 'median', map(st.median), 320, 860, 320, 'Median = ' + K.format(st.median))));
    K.scope(ctx,H.scope7,() => (H.text(ctx, S, 'Sample SD\n' + K.format(st.sd) + '\nn = ' + st.n, 860, 450)));
    if (st.sd !== null) K.scope(ctx,H.scope3,() => (H.interval(ctx, map(st.mean - st.sd), map(st.mean + st.sd), 590, H.on(S, 'sd') ? C.coral : C.blueLt, map(st.mean))));
    K.scope(ctx,H.scope14,() => (H.note(ctx, S, st.sd === null ? 'Sample SD needs at least two observations.\nOne observation cannot estimate sample spread.' : 'Lower bracket: mean ± one sample standard deviation.\nThis describes data spread, not uncertainty in the mean.')));
  }), summarize: H.stats, example: data.slice() });
})();
