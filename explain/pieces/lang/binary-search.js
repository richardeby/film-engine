/* EXPLAIN.langBinarySearch.draw(ctx,V,{p,t,labels,highlight,values,target,step})
   .make(values,target) returns inclusive [lo,hi] search snapshots.
   Values sorted numerically in a COPY; input is never changed. At most 8.
   t/1.3 or fractional step advances comparisons, then the result. */
(function () {
  'use strict';
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function make(values, target = 8) {
    const a = H.numbers(values, [1, 3, 4, 6, 8, 10, 12, 15]).sort((a, b) => a - b), trace = [];
    target = H.num(target, 8);
    let lo = 0, hi = a.length - 1, found = -1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      trace.push({ lo, hi, mid, found: -1, action: 'Compare ' + a[mid] + ' with ' + target });
      if (a[mid] === target) { found = mid; break; }
      if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    trace.push({ lo, hi, mid: found, found, action: found < 0 ? 'Not found' : 'Found at index ' + found });
    return { values: a, target, trace };
  }
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), m = make(o.values, o.target), s = H.sample(m.trace, o, 1.3).current;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Binary search', 'Sorted input is required. Keep only the possible half after each comparison.', o)));
    m.values.forEach((v, i) => { const _partC1348 = window.EXPLAIN.parts.begin(ctx, 'slot-'+i, 'cell', undefined); try {
      const x = 125 + i * 146, p = window.EXPLAIN.parts.progress(H.part(o, i, m.values.length)), inside = i >= s.lo && i <= s.hi;
      ctx.save(); ctx.globalAlpha *= inside ? 1 : 0.22;
      window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 340, 126, 112, [v], p, C.tealDk, i === s.mid || window.EXPLAIN.parts.hot(null, o.highlight === i))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.value(ctx, i, x, 435, p, { color: C.textDim }))); ctx.restore();
    } finally { window.EXPLAIN.parts.end(_partC1348); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'Target: ' + m.target, 60, 215, o, { color: C.amber })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s.action, 60, 525, o)));
    if (s.mid >= 0) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, 125 + s.mid * 146, 285, 780, 215, 'middle index')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Zero-based indices; duplicate matches need not be the first.', o)));
    H.end(ctx);
  }
  H.register('langBinarySearch', { draw, make });
})();
