/* EXPLAIN.atmosphere.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'layers'|'temperature'}). Highlights: troposphere, stratosphere,
   mesosphere, thermosphere, exosphere, ozone, temperature.
   Compressed, NONLINEAR altitude bands; approximate variable boundaries.
   Temperature view is qualitative, not a sounding or a numeric temperature
   axis. anchor(name,V) returns a part in screen coordinates. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const bands = [
    { id: 'exosphere', title: 'Exosphere', range: 'Above ~500–1,000 km', y: 136, h: 94, col: C.indigo },
    { id: 'thermosphere', title: 'Thermosphere', range: '~85 to ~500–1,000 km', y: 230, h: 94, col: C.dusk },
    { id: 'mesosphere', title: 'Mesosphere', range: '~50–85 km', y: 324, h: 94, col: C.blue },
    { id: 'stratosphere', title: 'Stratosphere', range: '~12–50 km', y: 418, h: 94, col: C.tealDk },
    { id: 'troposphere', title: 'Troposphere', range: 'Surface to ~12 km', y: 512, h: 94, col: C.teal },
  ];
  const anchors = { exosphere: [540, 180], thermosphere: [540, 275], mesosphere: [540, 370],
    stratosphere: [540, 460], troposphere: [540, 554], ozone: [325, 466], temperature: [898, 418] };
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const profile = o.mode === 'temperature', left = 80, width = profile ? 425 : 510;
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, profile ? 'Atmosphere • temperature with height' : 'Atmosphere • five layers', q)));
    bands.forEach((b, i) => H.scope(ctx, b.id, 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 4 - i, 5, left + width / 2, b.y + b.h / 2, () => {
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, left, b.y, width, b.h - 3, H.color(o, b.id, b.col), 0.9, 14)));
      // Symbolic particle density falls with height; positions are seeded.
      const R = F.rng(44 + i);
      for (let k = 0; k < 5 + i * 6; k++) { H.scope(ctx, "particle-" + k, 'region', () => {
        const x = left + 15 + R() * (width - 30), y = b.y + 12 + R() * 65;
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, x + Math.sin(q.t * 0.4 + k) * 2, y, 1.8, C.blueLt, 0.34)));
      }); }
      if (profile && q.labels) H.leaf(ctx, "text", 'label', () => (H.text(ctx, b.title, left + 20, b.y + 55, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)))));
    }))));
    if (!profile) {
      H.reference(ctx, "stratosphere/ozone", 'region', () => (H.box(ctx, 110, 451, 450, 30, H.color(o, 'ozone', C.blueLt), 0.45, 15)));
      if (q.labels) H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'ozone-rich band', 335, 478, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
      H.reference(ctx, "troposphere/cloud", 'region', () => (H.cloud(ctx, 280, 566, 145, 36, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, C.blueLt)));
      bands.forEach((b, i) => H.scope(ctx, b.id, 'region', () => (H.call(ctx, q, { x: 560, y: b.y + 44, lx: 725, ly: b.y + 25,
        text: b.title, sub: b.range, p: window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 4 - i, 5)), color: H.color(o, b.id, C.tealLt) }))));
    } else {
      // Same compressed altitude transform as the bands. X is qualitative.
      const pts = [[900, 604], [770, 512], [770, 491], [950, 418], [690, 324], [1110, 245]];
      const path = F.poly(pts), e = F.ease.out(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)));
      H.reference(ctx, 'temperature', 'edge', () => (H.line(ctx, F.sub(path, 0, e), H.color(o, 'temperature', C.amber), 7)));
      for (const a of pts) H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, a[0], a[1], 6, C.amberCore, e)));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[1110, 245], [1160, 233]], e, { color: C.amber, width: 5 })));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[625, 606], [1190, 606]], C.blueLt, 2, 0.6)));
      {
        H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'cooler', 625, 124, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
        H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'warmer →', 1010, 124, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
      }
      H.reference(ctx, "Ozone absorbs", 'label', () => (H.call(ctx, q, { x: 920, y: 434, lx: 920, ly: 508, text: 'Ozone absorbs', sub: 'solar UV', color: C.amber })));
    }
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, profile ? ['Qualitative profile • height is compressed; x has no numeric scale.',
      'Upper air can be very hot but extremely thin.'] : ['Height compressed • boundaries vary with latitude and solar activity.',
      'Most ozone is in the stratosphere; its rich band is about 15–35 km.'], q)));
    ctx.restore();
  }
  H.register('atmosphere', { draw, bands, anchor: (name, V = { ox: 0, oy: 0, s: 1 }) => F.pt(anchors[name] || anchors.ozone, V) });
})();
