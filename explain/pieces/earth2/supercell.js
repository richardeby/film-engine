/* EXPLAIN.supercell.draw(ctx,V,{p,t,alpha,labels,highlight,tornado:0..1}).
   Highlights: updraft, downdraft, anvil, shear, tornado. tornado=0 is a
   non-tornadic supercell, 1 a fully developed ground-contact vortex.
   Intermediate values depict an illustrative funnel progression; a visible
   condensation funnel need not reach the ground for a real tornado to exist.
   Side-section schematic: broad rotating updraft distinct from small tornado. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const tor = H.unit(o.tornado);
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, tor > 0 ? 'Supercell • a possible tornado' : 'Supercell • a rotating updraft', q)));
    H.reference(ctx, "ground", 'region', () => (H.box(ctx, 70, 574, 1140, 35, C.tealDk, 0.9, 12)));
    H.scope(ctx, "cloud", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 0, 4, 610, 325, () => {
      H.reference(ctx, "cloud-body", 'region', () => (H.area(ctx, [[403, 443], [408, 330], [436, 228], [528, 185], [690, 180], [811, 215], [795, 330], [818, 443]], C.blue, 0.85)));
      H.reference(ctx, 'anvil', 'region', () => (H.cloud(ctx, 625, 215, 590, 90, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, H.color(o, 'anvil', C.blueLt))));
      H.leaf(ctx, "cloud", 'region', () => (H.cloud(ctx, 585, 419, 450, 60, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, C.blue)));
      H.leaf(ctx, "cloud", 'region', () => (H.cloud(ctx, 528, 449, 175, 33, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, C.tealDk)));
    })));
    // Precipitation falls on the forward-flank side, separate from inflow.
    H.scope(ctx, "precipitation", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 1, 4, 750, 493, () => {
      for (let i = 0; i < 30; i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const x = 676 + (i % 10) * 14, y = 461 + F.mod(q.t * 38 + Math.floor(i / 10) * 31 + i * 3, 102);
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y], [x - 4, Math.min(568, y + 11)]], C.blueLt, 2.5, 0.6)));
      }); }
    })));
    H.reference(ctx, 'updraft', 'edge', () => (H.flow(ctx, [[307, 551], [414, 528], [492, 390], [515, 279]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, H.color(o, 'updraft', C.amber), 5, true)));
    H.reference(ctx, 'downdraft', 'edge', () => (H.flow(ctx, [[730, 336], [790, 450], [845, 544], [965, 555]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, H.color(o, 'downdraft', C.blueLt), 5)));
    for (let j = 0; j < 3; j++) { H.scope(ctx, "ray-" + j, 'region', () => {
      const pts = []; for (let k = 0; k <= 30; k++) {
        const a = -0.2 - k / 30 * Math.PI * 1.55;
        pts.push([511 + 60 * Math.cos(a), 302 + j * 49 + 15 * Math.sin(a)]);
      }
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, pts, F.ease.out(window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), j, 3))), { color: H.color(o, 'updraft', C.amber), width: 3, smooth: false })));
    }); }
    if (tor > 0) H.scope(ctx, "tornado", 'region', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), 3, 4, 535, 520, () => {
      const bottom = 475 + 99 * tor, center = 532 + 5 * Math.sin(q.t * 1.1);
      H.reference(ctx, "anvil", 'region', () => (H.area(ctx, [[496, 470], [554, 470], [546, F.lerp(470, bottom, 0.35)], [center + 10, bottom],
        [center - 10, bottom], [513, F.lerp(470, bottom, 0.4)]], H.color(o, 'tornado', C.tealLt), 0.8)));
      for (let i = 0; i < 6; i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const y = 478 + (bottom - 482) * i / 6, r = F.lerp(25, 9, i / 6);
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[center - r, y + 4 * Math.sin(q.t * 4 + i)], [center, y + 5], [center + r, y - 2]], C.blue, 3, 0.7)));
      }); }
      if (tor >= 0.98) {
        H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx, center, 574, 34, 9, C.tealLt, 0.4)));
        for (let i = 0; i < 12; i++) { H.scope(ctx, "particle-" + i, 'region', () => {
          const a = i / 12 * F.TAU + q.t * 2;
          H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, center + Math.cos(a) * 30, 568 + Math.sin(a) * 8, 2, C.blueLt, 0.7)));
        }); }
      }
    })));
    H.reference(ctx, "Anvil", 'label', () => (H.call(ctx, q, { x: 707, y: 203, lx: 868, ly: 133, text: 'Anvil', sub: 'Air spreads aloft' })));
    H.reference(ctx, "Rotating updraft", 'label', () => (H.call(ctx, q, { x: 505, y: 348, lx: 65, ly: 182, text: 'Rotating updraft', sub: 'Mesocyclone', color: C.amber })));
    H.reference(ctx, "Downdraft", 'label', () => (H.call(ctx, q, { x: 806, y: 479, lx: 905, ly: 383, text: 'Downdraft', sub: 'Rain-cooled air', color: C.blueLt })));
    if (tor > 0) H.reference(ctx, "call", 'label', () => (H.call(ctx, q, { x: 535, y: 547, lx: 85, ly: 491, text: tor >= 0.98 ? 'Tornado' : 'Funnel developing', color: C.coral })));
    else {
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[120, 397], [240, 397]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: H.color(o, 'shear', C.tealLt), width: 4 })));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[120, 448], [195, 448]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: H.color(o, 'shear', C.tealLt), width: 4 })));
      if (q.labels) H.leaf(ctx, "text", 'label', () => (H.text(ctx, 'Wind shear', 82, 505, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)))));
    }
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, [tor > 0 ? 'A tornado is a rotating air column in contact with the ground.' : 'Wind shear: wind changes speed and/or direction with height.',
      'Schematic • most supercells do not produce a tornado.'], q)));
    ctx.restore();
  }
  H.register('supercell', { draw });
})();
