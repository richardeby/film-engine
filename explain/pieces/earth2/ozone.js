/* EXPLAIN.ozone.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'chemistry'|'recovery',release:0..1}). Highlights: chlorine, protocol,
   global, arctic, antarctic. release selects CFC-11 photolysis: intact before
   0.5, CCl2F radical + detached Cl radical after; atoms are conserved.
   Chemistry is one upper-stratospheric catalytic cycle, not the complete
   Antarctic ozone-hole mechanism. Recovery years are CONDITIONAL projections
   from WMO/UNEP's 2022 assessment, never presented as observations. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const recovery = [
    { id: 'global', label: 'Near-global', year: 2040 },
    { id: 'arctic', label: 'Arctic', year: 2045 },
    { id: 'antarctic', label: 'Antarctic', year: 2066 },
  ];
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const policy = o.mode === 'recovery';
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, policy ? 'Ozone protection • policy and recovery' : 'Ozone and CFCs • chlorine can be reused', q)));
    if (policy) {
      H.scope(ctx, "protocol", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 0, 4, 233, 360, () => {
        H.reference(ctx, 'protocol', 'region', () => (H.box(ctx, 65, 232, 330, 324, H.color(o, 'protocol', C.tealDk), 0.9)));
        {
          H.reference(ctx, "year", 'label', () => (H.text(ctx, '1987', 230, 309, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { size: 60, align: 'center', color: C.tealLt })));
          H.reference(ctx, "name", 'label', () => (H.text(ctx, 'Montreal', 230, 379, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
          H.reference(ctx, "name", 'label', () => (H.text(ctx, 'Protocol', 230, 425, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
          H.reference(ctx, "purpose", 'label', () => ((H.text(ctx, 'Controls ODS', 230, 506, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim }))));
        }
      })));
      if (q.labels) {
        H.reference(ctx, "projection-title", 'label', () => (H.text(ctx, 'Projected return to 1980 ozone levels', 828, 146, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
        H.reference(ctx, "assessment", 'label', () => (H.text(ctx, 'WMO / UNEP 2022 assessment', 828, 195, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', color: C.textDim })));
      }
      recovery.forEach((r, i) => H.scope(ctx, r.id, 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i + 1, 4, 580 + i * 260, 380, () => {
        const x = 460 + i * 260, color = H.color(o, r.id, C.blue);
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, x, 269, 235, 287, color, 0.55)));
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, x + 117, 313, 11, C.tealLt, 0.82 + 0.18 * Math.sin(q.t * 1.5 + i))));
        {
          H.reference(ctx, "region", 'label', () => (H.text(ctx, r.label, x + 117, 379, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
          H.reference(ctx, "year", 'label', () => (H.text(ctx, '~' + r.year, x + 117, 462, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center', size: 48 })));
        }
      }))));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['ODS = ozone-depleting substances • CFC controls support recovery.',
        'Projections assume current policies continue; these are not deadlines.'], q)));
    } else {
      const release = H.unit(o.release, 1), broken = release >= 0.5;
      H.scope(ctx,'photolysis','card',()=>H.leaf(ctx, "box", 'region', () => (H.box(ctx,65,146,355,451,C.ink,0.3))));
      H.scope(ctx,'catalytic-cycle','card',()=>H.leaf(ctx, "box", 'region', () => (H.box(ctx,464,146,747,451,C.ink,0.3))));
      H.scope(ctx,'photolysis','card',()=>EXPLAIN.earth2Molecule.draw(ctx, null, { kind: broken ? 'CCl2F' : 'CFC11', x: 232, y: 330,
        p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), t: q.t, labels: q.labels, highlight: o.highlight }));
      if (broken) H.scope(ctx,'photolysis','card',()=>EXPLAIN.earth2Molecule.draw(ctx, null, { kind: 'Cl', x: 147 - 40 * F.seg(release, 0.5, 1), y: 330,
        p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), t: q.t, labels: q.labels, highlight: 'Cl' }));
      H.reference(ctx, "photolysis/UV", 'edge', () => (H.flow(ctx, [[94, 176], [125, 217], [148, 280]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, C.amber, 3, true)));
      {
        H.reference(ctx, "photolysis/UV-label", 'label', () => (H.text(ctx, 'Solar UV', 198, 205, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.amber })));
        H.reference(ctx, "photolysis/reactant-label", 'label', () => (H.text(ctx, 'CFC-11 + UV', 240, 495, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
        H.reference(ctx, "photolysis/product-label", 'label', () => (H.text(ctx, '→ CCl₂F• + Cl•', 240, 549, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { align: 'center' })));
        H.reference(ctx, "catalytic-cycle/step-1/title", 'label', () => (H.text(ctx, '1   Ozone destroyed', 510, 219, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.coral })));
        H.reference(ctx, "catalytic-cycle/step-1/equation", 'label', () => (H.text(ctx, 'Cl• + O₃ → ClO• + O₂', 540, 280, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { size: 40 })));
        H.reference(ctx, "catalytic-cycle/step-2/title", 'label', () => (H.text(ctx, '2   Chlorine regenerated', 510, 381, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.tealLt })));
        H.reference(ctx, "catalytic-cycle/step-2/equation", 'label', () => (H.text(ctx, 'ClO• + O → Cl• + O₂', 540, 442, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { size: 40 })));
        H.reference(ctx, "catalytic-cycle/net", 'label', () => (H.text(ctx, 'Net: O₃ + O → 2 O₂', 540, 553, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)))));
      }
      H.reference(ctx, "catalytic-cycle/chlorine", 'edge', () => (H.flow(ctx, [[1103, 439], [1173, 344], [1110, 279]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, H.color(o, 'chlorine', C.tealLt), 3)));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Stratospheric ozone absorbs UV • chlorine speeds ozone loss.',
        'One catalytic cycle • polar ozone loss involves additional chemistry.'], q)));
    }
    ctx.restore();
  }
  H.register('ozone', { draw, recovery });
})();
