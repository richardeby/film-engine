/* EXPLAIN.langBinarySearch.draw(ctx,V,{p,t,labels,highlight,values,target,step})
   .make(values,target) returns inclusive [lo,hi] search snapshots.
   Values sorted numerically in a COPY; input is never changed. At most 8.
   t/1.3 or fractional step advances comparisons, then the result. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function make(values, target = 8) {
    const a = H.numbers(values, [1, 3, 4, 6, 8, 10, 12, 15]).sort((a, b) => a - b), trace = [];
    target = K.number(target,{fallback:8});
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
    const o = K.state(options), m = make(o.values, o.target), s = H.sample(m.trace, o, 1.3).current;
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Binary search', 'Sorted input is required. Keep only the possible half after each comparison.', o)));
    m.values.forEach((v, i) => { const _partC1348 = P.begin(ctx, 'slot-'+i, 'cell', undefined); try {
      const x = 125 + i * 146, p = K.progress(o.p,{i,n:m.values.length,spread:.48}), inside = i >= s.lo && i <= s.hi;
      ctx.save(); ctx.globalAlpha *= inside ? 1 : 0.22;
      P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 340, 126, 112, [v], p, C.tealDk, i === s.mid || P.hot(null, o.highlight === i))));
      P.leaf(ctx, "caption", 'label', () => (H.value(ctx, i, x, 435, p, { color: C.textDim }))); ctx.restore();
    } finally { P.end(_partC1348); } });
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('Target: ' + m.target),x:60,y:215,p:P.progress(o.p),shadow:true, color: C.amber }))));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(s.action),x:60,y:525,p:P.progress(o.p),shadow:true,role:'annotation',labels:o.labels!==false}))));
    if (s.mid >= 0) P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:125 + s.mid * 146,y:285,lx:780,ly:215,text:'middle index',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Zero-based indices; duplicate matches need not be the first.', o)));
    });
  }
  K.register('langBinarySearch',{ draw, make });
})();
