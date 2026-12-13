/* EXPLAIN.computeCompare.draw(ctx,V,{p,t,labels,alpha,highlight,workload:'both'|'serial'|'parallel'})
   Highlight: cpu,gpu,core0..core3,lanes. Counts are conceptual (4 cores,
   48 GPU arithmetic lanes grouped into blocks); NEVER a benchmark or ratio.
   Animated schedules illustrate dependent vs independent work, not speed.
   A GPU lane is not equivalent to an independently scheduled CPU core. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = K.state(options), cpuOn = o.workload !== 'parallel', gpuOn = o.workload !== 'serial';
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'CPU & GPU: different strengths', 'CPU: latency and control | GPU: parallel throughput')));
    P.leaf(ctx, 'cpu', 'card', () => (H.panel(ctx, o, 'cpu', 60, 165, 540, 350, P.progress(o.p), C.indigo)));
    P.leaf(ctx, 'gpu', 'card', () => (H.panel(ctx, o, 'gpu', 680, 165, 540, 350, K.progress(P.progress(o.p),{i:1,n:3,spread:.45}), C.indigo)));
    { P.link(ctx, 'caption', 'label', 'cpu', () => (H.text(ctx, 'CPU cores', 330, 215, P.progress(o.p), { align: 'center' }))); P.link(ctx, 'caption', 'label', 'gpu', () => (H.text(ctx, 'GPU execution groups', 950, 215, P.progress(o.p), { align: 'center' }))); }
    for (let i = 0; i < 4; i++) { const _partC1114 = P.begin(ctx, 'core'+i, 'card', undefined, 'cpu'); try {
      const x = 90 + (i % 2) * 245, y = 240 + Math.floor(i / 2) * 130, q = K.progress(P.progress(o.p),{i,n:5,spread:.45});
      P.leaf(ctx, String('core' + i), 'card', () => (H.panel(ctx, o, 'core' + i, x, y, 220, 110, q, C.tealDk, () => {
        // Different sub-block sizes symbolize substantial per-core control and cache.
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 14, y + 17, 76, 76, C.blue, undefined, 8)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 100, y + 17, 105, 30, C.teal, undefined, 8)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 100, y + 56, 48, 37, C.teal, undefined, 8)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 157, y + 56, 48, 37, C.teal, undefined, 8)));
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 25, y + 55], [x + 120, y + 55], [x + 180, y + 75]], o, cpuOn && Math.floor(F.mod(o.t, 4)) === i, 0.1)));
      })));
    } finally { P.end(_partC1114); } }
    for (let group = 0; group < 4; group++) { const _partC1825 = P.begin(ctx, 'execution-group-'+(group+1), 'card', undefined, 'gpu'); try {
      const gx = 705 + (group % 2) * 255, gy = 240 + Math.floor(group / 2) * 130;
      P.leaf(ctx, 'lanes', 'card', () => (H.panel(ctx, o, 'lanes', gx, gy, 230, 110, K.progress(P.progress(o.p),{i:group,n:5,spread:.45}), C.tealDk, () => {
        for (let i = 0; i < 12; i++) { const _partC2036 = P.begin(ctx, 'lane-'+(i+1), 'cell', undefined); try {
          const x = gx + 13 + (i % 6) * 35, y = gy + 14 + Math.floor(i / 6) * 47;
          P.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 27, 32, C.blue, undefined, 6)));
          if (gpuOn) {
            const v = 0.5 + 0.5 * Math.sin(o.t * 2.5 + group * 0.7);
            P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 13.5, y + 16, 5, F.mixHex(C.tealLt, C.amber, v))));
            P.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x + 13.5, y + 16, 16, C.amber, v * 0.18)));
          }
        } finally { P.end(_partC2036); } }
      })));
    } finally { P.end(_partC1825); } }
    P.link(ctx, 'caption', 'label', 'cpu', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[130, 290][0],y:[130, 290][1],lx:60,ly:565,text:'Complex cores',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.link(ctx, 'caption', 'label', 'gpu', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[1185, 400][0],y:[1185, 400][1],lx:1230,ly:565,text:'Simpler arithmetic lanes',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    if (o.labels) {
      P.link(ctx, 'caption', 'label', 'cpu', () => (H.text(ctx, 'Branchy, serial work', 330, 630, P.progress(o.p), { align: 'center' })));
      P.link(ctx, 'caption', 'label', 'gpu', () => (H.text(ctx, 'Graphics, parallel math', 950, 630, P.progress(o.p), { align: 'center' })));
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Schematic counts; GPU lanes and CPU cores are different units.')));
    });
  }
  K.register('computeCompare',{ draw });
})();
