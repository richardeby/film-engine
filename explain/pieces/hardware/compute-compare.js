/* EXPLAIN.computeCompare.draw(ctx,V,{p,t,labels,alpha,highlight,workload:'both'|'serial'|'parallel'})
   Highlight: cpu,gpu,core0..core3,lanes. Counts are conceptual (4 cores,
   48 GPU arithmetic lanes grouped into blocks); NEVER a benchmark or ratio.
   Animated schedules illustrate dependent vs independent work, not speed.
   A GPU lane is not equivalent to an independently scheduled CPU core. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = H.options(options), cpuOn = o.workload !== 'parallel', gpuOn = o.workload !== 'serial';
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'CPU & GPU: different strengths', 'CPU: latency and control | GPU: parallel throughput')));
    window.EXPLAIN.parts.leaf(ctx, String('cpu'), 'card', () => (H.panel(ctx, o, 'cpu', 60, 165, 540, 350, window.EXPLAIN.parts.progress(o.p), C.indigo)));
    window.EXPLAIN.parts.leaf(ctx, String('gpu'), 'card', () => (H.panel(ctx, o, 'gpu', 680, 165, 540, 350, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 3)), C.indigo)));
    { window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'cpu', () => (H.text(ctx, 'CPU cores', 330, 215, window.EXPLAIN.parts.progress(o.p), { align: 'center' }))); window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'gpu', () => (H.text(ctx, 'GPU execution groups', 950, 215, window.EXPLAIN.parts.progress(o.p), { align: 'center' }))); }
    for (let i = 0; i < 4; i++) { const _partC1114 = window.EXPLAIN.parts.begin(ctx, 'core'+i, 'card', undefined, 'cpu'); try {
      const x = 90 + (i % 2) * 245, y = 240 + Math.floor(i / 2) * 130, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 5));
      window.EXPLAIN.parts.leaf(ctx, String('core' + i), 'card', () => (H.panel(ctx, o, 'core' + i, x, y, 220, 110, q, C.tealDk, () => {
        // Different sub-block sizes symbolize substantial per-core control and cache.
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 14, y + 17, 76, 76, C.blue, undefined, 8)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 100, y + 17, 105, 30, C.teal, undefined, 8)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 100, y + 56, 48, 37, C.teal, undefined, 8)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 157, y + 56, 48, 37, C.teal, undefined, 8)));
        window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 25, y + 55], [x + 120, y + 55], [x + 180, y + 75]], o, cpuOn && Math.floor(F.mod(o.t, 4)) === i, 0.1)));
      })));
    } finally { window.EXPLAIN.parts.end(_partC1114); } }
    for (let group = 0; group < 4; group++) { const _partC1825 = window.EXPLAIN.parts.begin(ctx, 'execution-group-'+(group+1), 'card', undefined, 'gpu'); try {
      const gx = 705 + (group % 2) * 255, gy = 240 + Math.floor(group / 2) * 130;
      window.EXPLAIN.parts.leaf(ctx, String('lanes'), 'card', () => (H.panel(ctx, o, 'lanes', gx, gy, 230, 110, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), group, 5)), C.tealDk, () => {
        for (let i = 0; i < 12; i++) { const _partC2036 = window.EXPLAIN.parts.begin(ctx, 'lane-'+(i+1), 'cell', undefined); try {
          const x = gx + 13 + (i % 6) * 35, y = gy + 14 + Math.floor(i / 6) * 47;
          window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 27, 32, C.blue, undefined, 6)));
          if (gpuOn) {
            const v = 0.5 + 0.5 * Math.sin(o.t * 2.5 + group * 0.7);
            window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 13.5, y + 16, 5, F.mixHex(C.tealLt, C.amber, v))));
            window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x + 13.5, y + 16, 16, C.amber, v * 0.18)));
          }
        } finally { window.EXPLAIN.parts.end(_partC2036); } }
      })));
    } finally { window.EXPLAIN.parts.end(_partC1825); } }
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'cpu', () => (H.call(ctx, o, [130, 290], 60, 565, 'Complex cores')));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'gpu', () => (H.call(ctx, o, [1185, 400], 1230, 565, 'Simpler arithmetic lanes', undefined, 'left')));
    if (o.labels) {
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'cpu', () => (H.text(ctx, 'Branchy, serial work', 330, 630, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'gpu', () => (H.text(ctx, 'Graphics, parallel math', 950, 630, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Schematic counts; GPU lanes and CPU cores are different units.')));
    ctx.restore();
  }
  H.register('computeCompare', { draw });
})();
