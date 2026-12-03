/* EXPLAIN.hurricane.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'structure'|'categories',hemisphere:'north'|'south',category:1..5}).
   Highlights: eye, eyewall, rainbands, fuel. category selects a row,
   NEVER changes storm diameter. Categories use NHC one-minute sustained mph;
   this is a wind classification, not a flood/surge risk scale.
   categories is exposed for reuse. Structure is a schematic plan view. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const categories = [
    { category: 1, mph: '74–95', min: 74, max: 95 },
    { category: 2, mph: '96–110', min: 96, max: 110 },
    { category: 3, mph: '111–129', min: 111, max: 129 },
    { category: 4, mph: '130–156', min: 130, max: 156 },
    { category: 5, mph: '157+', min: 157, max: Infinity },
  ];
  function fuel(ctx, q, o) { return H.scope(ctx, "fuel", 'region', () => {
    H.leaf(ctx, "box", 'region', () => (H.box(ctx, 780, 412, 410, 160, C.blue, 0.55)));
    for (let i = 0; i < 8; i++) { H.scope(ctx, "detail-" + i, 'region', () => {
      const y = 445 + i * 16;
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[800, y], [900, y + 3], [1000, y], [1180, y + 3]], C.blueLt, 2, 0.2)));
    }); }
    H.leaf(ctx, "cloud", 'region', () => (H.cloud(ctx, 987, 245, 220, 74, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t)));
    for (let i = 0; i < 3; i++) H.scope(ctx, "detail-" + i, 'region', () => (H.flow(ctx, [[875 + i * 110, 414], [870 + i * 110, 348], [900 + i * 80, 294]],
      window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i, 3)), q.t + i, H.color(o, 'fuel', C.amber), 3, true)));
    H.reference(ctx, "Moist air rises", 'label', () => (H.call(ctx, q, { x: 931, y: 360, lx: 786, ly: 141, text: 'Moist air rises', sub: 'Condensation releases heat', color: C.amber })));
    if (q.labels) H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Warm ocean', 985, 524, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
  }); }
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const cats = o.mode === 'categories';
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, cats ? 'Hurricanes • wind categories and heat supply' : 'Hurricane • eye, eyewall and rainbands', q)));
    if (cats) {
      const selected = Math.round(F.clamp(H.num(o.category, 3), 1, 5));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Category   Sustained wind (mph)', 70, 143, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
      categories.forEach((c, i) => H.scope(ctx, "category-" + c.category, 'row', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i, 5, 380, 210 + i * 77, () => {
        const y = 178 + i * 77, active = c.category === selected;
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, 66, y, 620, 65, active ? C.coral : C.tealDk, active ? 0.65 : 0.65)));
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 110, y + 33, 24, active ? C.coral : C.teal)));
        {
          H.leaf(ctx, "text", 'label', () => (H.text(ctx, c.category, 110, y + 45, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
          H.leaf(ctx, "text", 'label', () => (H.text(ctx, c.mph, 285, y + 45, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)))));
          if (c.category >= 3) H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Major', 524, y + 45, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim })));
        }
      }))));
      fuel(ctx, q, o);
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Saffir–Simpson: maximum 1-minute sustained surface wind.',
        'Wind only • rainfall, flooding and storm surge are separate hazards.'], q)));
    } else {
      const cx = 465, cy = 375, sense = o.hemisphere === 'south' ? -1 : 1;
      H.scope(ctx, "storm", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 0, 4, cx, cy, () => H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx, cy, 225, C.blue, 0.16))))));
      for (let b = 0; b < 4; b++) H.scope(ctx, "storm/rainband-" + b, 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), b, 4, cx, cy, () => {
        const pts = [];
        for (let k = 0; k <= 60; k++) {
          const u = k / 60, r = 69 + u * 160, a = b * F.TAU / 4 + sense * u * 3.7 - sense * q.t * 0.045;
          pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        H.reference(ctx, 'rainbands', 'edge', () => (H.line(ctx, pts, H.color(o, 'rainbands', C.blue), 31, 0.7)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, C.blueLt, 7, 0.5)));
        // Small cloud lobes travel only with the slow pattern rotation.
        for (let k = 4; k < pts.length; k += 6) H.scope(ctx, "particle-" + k, 'region', () => (H.dot(ctx, pts[k][0], pts[k][1], 10, C.blueLt, 0.35)));
      })));
      H.scope(ctx, "eyewall", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 1, 3, cx, cy, () => {
        H.reference(ctx, 'eyewall', 'region', () => (H.dot(ctx, cx, cy, 74, H.color(o, 'eyewall', C.teal))));
        for (let i = 0; i < 20; i++) { H.scope(ctx, "particle-" + i, 'region', () => {
          const a = i / 20 * F.TAU - sense * q.t * 0.08;
          H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx + Math.cos(a) * 59, cy + Math.sin(a) * 59, 12, C.tealLt, 0.65)));
        }); }
        H.reference(ctx, 'eye', 'region', () => (H.dot(ctx, cx, cy, 38, H.color(o, 'eye', C.navy))));
      })));
      const arc = []; for (let i = 0; i <= 40; i++) {
        const a = -sense * (0.2 + i / 40 * 1.65);
        arc.push([cx + 175 * Math.cos(a), cy + 175 * Math.sin(a)]);
      }
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, arc, F.ease.out(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p))), { color: C.tealLt, width: 4, smooth: false })));
      H.reference(ctx, "Eye", 'label', () => (H.call(ctx, q, { x: cx, y: cy, lx: 60, ly: 140, text: 'Eye', sub: 'Relatively calm' })));
      H.reference(ctx, "Eyewall", 'label', () => (H.call(ctx, q, { x: cx + 61, y: cy - 12, lx: 835, ly: 198, text: 'Eyewall', sub: 'Strongest winds', color: H.color(o, 'eyewall', C.tealLt) })));
      const a = sense * 0.74 * 3.7 - sense * q.t * 0.045, r = 69 + 0.74 * 160;
      H.reference(ctx, "Spiral rainbands", 'label', () => (H.call(ctx, q, { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), lx: 835, ly: 438,
        text: 'Spiral rainbands', sub: 'Bands of thunderstorms' })));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, [o.hemisphere === 'south' ? 'Southern Hemisphere • clockwise circulation (schematic).' : 'Northern Hemisphere • counterclockwise circulation (schematic).',
        'Warm water supplies moisture and heat; wind shear also matters.'], q)));
    }
    ctx.restore();
  }
  H.register('hurricane', { draw, categories });
})();
