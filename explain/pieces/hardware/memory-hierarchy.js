/* EXPLAIN.memoryHierarchy.draw(ctx,V,{p,t,labels,alpha,highlight,data,domain})
   data: up to 6 {id,label,ns,valueLabel} positive finite latency values.
   domain:[minNs,maxNs] defaults to 0.1..1e7 and expands to include data.
   Highlight: row id. DEFAULTS, normalize(data), domain(data,requested),
   x(ns,domain) are public. Dot positions use log10(ns), never linear time.
   Defaults are illustrative orders of magnitude, not measured benchmarks. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  const DEFAULTS = [
    { id: 'registers', label: 'Registers', ns: 0.3, valueLabel: '~0.3 ns' },
    { id: 'l1', label: 'L1 cache', ns: 1, valueLabel: '~1 ns' },
    { id: 'ram', label: 'RAM', ns: 100, valueLabel: '~100 ns' },
    { id: 'ssd', label: 'SSD', ns: 100000, valueLabel: '~100 \u00b5s' },
    { id: 'hdd', label: 'HDD', ns: 10000000, valueLabel: '~10 ms' },
  ];
  function normalize(data) {
    const rows = Array.isArray(data) ? data.filter(d => d && Number.isFinite(d.ns) && d.ns > 0 && d.ns >= 1e-6 && d.ns <= 1e15).slice(0, 6) : [];
    return (rows.length ? rows : DEFAULTS).map((d, i) => ({ id: String(d.id || i), label: H.short(d.label || d.id || 'Item ' + (i + 1), 13), ns: d.ns,
      valueLabel: H.short(d.valueLabel || d.ns + ' ns', 12) }));
  }
  function domain(rows, requested) {
    let lo = -1, hi = 7;
    if (Array.isArray(requested) && requested[0] > 0 && requested[1] > requested[0] && requested.every(Number.isFinite)) {
      lo = Math.floor(Math.log10(Math.max(1e-6, requested[0]))); hi = Math.ceil(Math.log10(Math.min(1e15, requested[1])));
    }
    rows.forEach(d => { lo = Math.min(lo, Math.floor(Math.log10(d.ns))); hi = Math.max(hi, Math.ceil(Math.log10(d.ns))); });
    if (hi <= lo) hi = lo + 1;
    return [Math.pow(10, lo), Math.pow(10, hi)];
  }
  const x = (ns, D = [0.1, 1e7]) => 330 + (Math.log10(ns) - Math.log10(D[0])) / (Math.log10(D[1]) - Math.log10(D[0])) * 630;
  const superscript = n => String(n).split('').map(c => ({ '-': '\u207b', 0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074', 5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' })[c]).join('');
  function draw(ctx, V, options = {}) {
    const o = H.options(options), data = normalize(o.data), D = domain(data, o.domain);
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Memory & storage latency', 'Illustrative access times; lower is faster')));
    const lo = Math.round(Math.log10(D[0])), hi = Math.round(Math.log10(D[1])), step = Math.max(1, Math.ceil((hi - lo) / 8));
    for (let e = lo; e <= hi; e += step) { const _partC2613 = window.EXPLAIN.parts.begin(ctx, 'decade-'+e, 'axis', undefined); try {
      const xx = x(Math.pow(10, e), D);
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx, 160], [xx, 555]], F.rgba(C.blueLt, 0.16), 2, window.EXPLAIN.parts.progress(o.p))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, '10' + superscript(e), xx, 598, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
    } finally { window.EXPLAIN.parts.end(_partC2613); } }
    data.forEach((d, i) => { const _partC2854 = window.EXPLAIN.parts.begin(ctx, d.id, 'row', undefined); try {
      const y = 195 + i * (data.length > 5 ? 60 : 72), q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, data.length)), xx = x(d.ns, D);
      H.item(ctx, q, xx, y, () => {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[330, y], [960, y]], F.rgba(C.tealLt, 0.23), 2)));
        // Markers pop in at their true position: build animation never lies about latency.
        const col = window.EXPLAIN.parts.hot(d.id, H.hot(o, d.id)) ? C.coral : C.amber;
        if (o.labels) {
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, Object.assign({}, o, { p: 1 }), [xx, y], 50, y + 12, d.label, undefined, 'right', col)));
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d.valueLabel, 1230, y + 12, 1, { align: 'right', color: C.amberCore })));
        } else {
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => H.text(ctx, d.valueLabel, 1230, y + 12, 1, { align: 'right', color: C.amberCore }));
          window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, xx, y, 12, col)));
          window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx, xx, y, 16, 28, F.mod(o.t * 0.3 + i * 0.15, 1), col, 2, 0.35)));
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx, Object.assign({}, o, { p: 1 }), [xx, y], 50, y + 12, d.label, undefined, 'right', col)));
        }
      });
    } finally { window.EXPLAIN.parts.end(_partC2854); } });
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[330, 555], [960, 555]], C.blueLt, 3, window.EXPLAIN.parts.progress(o.p))));
    window.EXPLAIN.parts.leaf(ctx, "latency-in-ns-logarithmic-axis-each-decade-10x", 'label', () => (H.text(ctx, (H.annotationEnabled(o, 'axis-explanation') ? 'Latency in ns | logarithmic axis | each decade = 10x' : 'Latency in ns'), 640, 640, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Not a benchmark; hardware, access pattern and queueing matter.')));
    ctx.restore(); return { data, domain: D };
  }
  H.register('memoryHierarchy', { draw, DEFAULTS, normalize, domain, x });
})();
