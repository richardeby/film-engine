/* EXPLAIN.iceAges.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'record'|'orbits'}). Highlights: ice, cycles, eccentricity, obliquity,
   precession. Record is a qualitative schematic, NOT digitized ice-core data.
   It pairs ancient air bubbles (CO2) with ice isotopes (local temperature
   proxy). Orbits are independent exaggerated mechanisms, not an ephemeris. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  function orbit(ctx, cx, p, t, kind, o) { return H.scope(ctx, kind, 'region', () => {
    const cy = 338, color = H.color(o, kind, C.tealLt);
    H.scope(ctx, "orbit", 'region', () => (H.part(ctx, p, ['eccentricity', 'obliquity', 'precession'].indexOf(kind), 3, cx, cy, () => {
      if (kind === 'eccentricity') {
        const e = 0.25 + 0.18 * Math.sin(t * 0.4), a = 138, b = a * Math.sqrt(1 - e * e), f = a * e;
        ctx.strokeStyle = F.rgba(color, 0.9); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(cx, cy, a, b * 0.55, 0, 0, F.TAU); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
        H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, cx - f, cy, 50, C.amber, 0.45))); H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx - f, cy, 16, C.amber)));
        // Static orbital position; t varies eccentricity only, not an orbital speed model.
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx + a, cy, 20, C.blue))); H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx + a - 5, cy - 5, 6, C.tealLt)));
      } else {
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx, cy, 67, C.blue))); H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx, cx - 18, cy, 24, 48, C.teal, 0.8, -0.3)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[cx, cy - 114], [cx, cy + 114]], C.blueLt, 2, 0.4, [7, 8])));
        const angle = kind === 'obliquity' ? (23.3 + 1.2 * Math.sin(t * 0.5)) * Math.PI / 180 : 23.4 * Math.PI / 180;
        const ph = kind === 'precession' ? t * 0.55 : 0;
        const dx = Math.sin(angle) * 104 * (kind === 'precession' ? Math.cos(ph) : 1), dy = Math.cos(angle) * 104;
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[cx - dx, cy + dy], [cx + dx, cy - dy]], color, 6)));
        if (kind === 'precession') {
          ctx.strokeStyle = F.rgba(C.blueLt, 0.7); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(cx, cy - dy, 42, 15, 0, 0, F.TAU); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
          H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx + 42 * Math.cos(ph), cy - dy + 15 * Math.sin(ph), 6, C.coral)));
        }
      }
    })));
  }); }
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    if (o.mode === 'orbits') {
      H.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Milankovitch cycles • changing sunlight patterns', q)));
      const names = ['eccentricity', 'obliquity', 'precession'], centers = [240, 640, 1040];
      names.forEach((id, i) => H.scope(ctx, ["eccentricity","obliquity","precession"][i], 'region', () => (orbit(ctx, centers[i], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, id, o))));
      ['Orbit shape', 'Axis tilt', 'Axis wobble'].forEach((s, i) => H.scope(ctx, ["eccentricity","obliquity","precession"][i], 'region', () => (H.cardName(ctx, q, { x: centers[i] + 32, y: 260,
        lx: centers[i] - 140, ly: 160, text: s, color: H.color(o, names[i], C.tealLt) }))));
      if (q.labels) {
        ['Eccentricity', 'Obliquity', 'Climatic precession'].forEach((s, i) => H.scope(ctx, ["eccentricity","obliquity","precession"][i], 'region', () => (H.text(ctx, s, centers[i], 495, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' }))));
        ['~100,000 years', '~41,000 years', '~19,000–23,000 yr'].forEach((s, i) => H.scope(ctx, ["eccentricity","obliquity","precession"][i], 'region', () => (H.text(ctx, s, centers[i], 545, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim }))));
        H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Axis wobble: ~26,000 yr', 1040, 593, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim })));
      }
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Exaggerated geometry • precession combines axis and orbit changes.',
        'Season / latitude matter; ice and greenhouse gases amplify change.'], q)));
    } else {
      H.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Ice ages • an 800,000-year perspective', q)));
      H.scope(ctx, "ice", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 0, 3, 171, 347, () => {
        H.reference(ctx, 'ice', 'region', () => (H.box(ctx, 102, 208, 138, 355, H.color(o, 'ice', C.blue), 0.8, 45)));
        for (let i = 0; i < 16; i++) H.scope(ctx, "detail-" + i, 'region', () => (H.line(ctx, [[110, 228 + i * 20], [232, 235 + i * 20]], C.blueLt, 2, 0.35)));
        const R = F.rng(882);
        for (let i = 0; i < 23; i++) { H.scope(ctx, "particle-" + i, 'region', () => {
          const x = 122 + R() * 95, y = 245 + R() * 290;
          H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, x, y, 4 + R() * 4, C.blueLt, 0.8))); H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, x, y, 2, C.ink, 0.9)));
        }); }
      })));
      H.reference(ctx, "Ancient air", 'label', () => (H.call(ctx, q, { x: 180, y: 315, lx: 60, ly: 139, text: 'Ancient air', sub: 'Bubbles hold CO₂' })));
      // Irregular illustrative cycles. No ages of individual peaks are claimed.
      const points = [[0, 0.5]];
      const bounds = [0, 95, 190, 305, 405, 500, 610, 705, 800];
      for (let i = 1; i < bounds.length; i++) {
        const a = bounds[i - 1], b = bounds[i]; points.push([a + (b - a) * 0.78, 0.1 + (i % 3) * 0.04], [b, 0.82 + (i % 2) * 0.13]);
      }
      EXPLAIN.earthChart.draw(ctx, null, { p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), labels: q.labels, highlight: o.highlight,
        box: [470, 265, 690, 245], xDomain: [0, 800], yDomain: [0, 1],
        xTicks: [[0, '800'], [400, '400'], [800, '0']], yTicks: [[0.1, 'Colder'], [0.9, 'Warmer']],
        series: [{ id: 'cycles', points, color: C.tealLt }] });
      {
        H.leaf(ctx, "text", 'label', () => ((q.labels && H.text(ctx, 'Qualitative glacial cycles • schematic', 470, 219, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim }))));
        H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Thousands of years before 1950', 815, 601, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim })));
      }
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Ice isotopes infer Antarctic temperature; bubbles preserve past air.',
        'Typical glacial/interglacial CO₂: ~180–280 ppm • not a data trace.'], q)));
    }
    ctx.restore();
  }
  H.register('iceAges', { draw });
})();
