/* EXPLAIN.fungus.draw(ctx,V,{p,t,labels,highlight,kind:'yeast'|'hypha',bud:0..1}).
   Yeast: representative 6 µm mother diameter (240px), budding offspring.
   Hypha: representative 5 µm width (100px); a short septate segment, NOT a
   whole fungus. highlight: wall|nucleus|bud|septum|hypha. No size generalization.
   scales exposes both independent calibrations. bud defaults to 0.65.
   t moves small cytoplasmic granules; bud is explicitly timeline-driven. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const scales = Object.freeze({
    yeast: Object.freeze({ bodyMicrometres: 6, bodyPixels: 240, barMicrometres: 2, barPixels: 80 }),
    hypha: Object.freeze({ widthMicrometres: 5, widthPixels: 100, barMicrometres: 5, barPixels: 100 }),
  });
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const hypha = o.kind === 'hypha';
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Fungi are eukaryotes', hypha ? 'A septate hypha: a filament in a fungal network' : 'Budding yeast: a single-celled fungus')));
      if (hypha) {
        window.EXPLAIN.parts.leaf(ctx, "hypha", 'cell', () => (H.pop(ctx, 625, 382, H.build(o), () => {
          window.EXPLAIN.parts.part(ctx, "wall", 'region', () => (H.box(ctx, -275, -50, 550, 100, C.teal, C.tealLt, 30)));
          window.EXPLAIN.parts.part(ctx, "membrane", 'region', () => (H.box(ctx, -265, -40, 530, 80, C.tealDk, C.blueLt, 25)));
          for (const x of [-100, 80]) {const _scopeA1302 = window.EXPLAIN.parts.begin(ctx, "septum", 'region', undefined); try {

            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, -40], [x, -7]], C.tealLt, 8)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 7], [x, 40]], C.tealLt, 8)));
          
} finally { window.EXPLAIN.parts.end(_scopeA1302); }
}
          for (const x of [-185, -10, 175]) window.EXPLAIN.parts.part(ctx, "nuclei", 'region', () => (H.oval(ctx, x, 0, 20, 23, C.blue, C.blueLt)));
          window.EXPLAIN.parts.leaf(ctx, "scale-bar", 'axis', () => (H.scaleBar(ctx, Object.assign({}, o, { p: 1 }), -50, 177, 100, '5 µm')));
        })));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('hypha' === 'hypha' ? 'hypha' : 'hypha/' + ('hypha' === 'nucleus' ? 'nuclei' : 'hypha')) : 'yeast/' + 'hypha', () => (H.call(ctx, o, 'hypha', 382, 353, 48, 233, 'Hypha')));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('septum' === 'hypha' ? 'hypha' : 'hypha/' + ('septum' === 'nucleus' ? 'nuclei' : 'septum')) : 'yeast/' + 'septum', () => (H.call(ctx, o, 'septum', 525, 359, 48, 526, 'Septum with pore')));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('nucleus' === 'hypha' ? 'hypha' : 'hypha/' + ('nucleus' === 'nucleus' ? 'nuclei' : 'nucleus')) : 'yeast/' + 'nucleus', () => (H.call(ctx, o, 'nucleus', 800, 382, 929, 245, 'Nucleus')));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('wall' === 'hypha' ? 'hypha' : 'hypha/' + ('wall' === 'nucleus' ? 'nuclei' : 'wall')) : 'yeast/' + 'wall', () => (H.call(ctx, o, 'wall', 900, 382, 929, 485, 'Cell wall')));
        window.EXPLAIN.parts.leaf(ctx, "label-example-width-5-m-septa-and-nuclear-organization-vary-by-fungus", 'label', () => (H.note(ctx, o, 'Example width 5 µm; septa and nuclear organization vary by fungus.')));
      } else {
        const b = K.unit(o.bud, 0.65), budR = 32 + b * 34, bx = 625 + 102 + budR * 0.55, by = 378 - 75;
        window.EXPLAIN.parts.leaf(ctx, "yeast", 'cell', () => (H.pop(ctx, 625, 378, H.build(o), () => {
          window.EXPLAIN.parts.part(ctx, "bud", 'region', () => (H.oval(ctx, bx - 625, by - 378, budR, budR, C.tealDk, C.tealLt)));
          window.EXPLAIN.parts.part(ctx, "wall", 'region', () => (H.oval(ctx, 0, 0, 120, 120, C.teal, C.tealLt)));
          window.EXPLAIN.parts.part(ctx, "membrane", 'region', () => (H.oval(ctx, 0, 0, 110, 110, C.tealDk, C.blueLt)));
          window.EXPLAIN.parts.part(ctx, "nucleus", 'region', () => (H.oval(ctx, -24, -3, 29, 29, C.blue, C.blueLt)));
          window.EXPLAIN.parts.part(ctx, "vacuole", 'region', () => (H.oval(ctx, 44, 31, 35, 38, C.navy, C.tealLt)));
          for (let i = 0; i < 10; i++) {
            const a = i * F.TAU / 10;
            window.EXPLAIN.parts.part(ctx, "cytoplasmic-granule", 'region', () => (H.oval(ctx, Math.cos(a) * 85, Math.sin(a) * 85 + Math.sin(o.t + i) * 2, 4, 3, C.tealLt)));
          }
          window.EXPLAIN.parts.leaf(ctx, "scale-bar", 'axis', () => (H.scaleBar(ctx, Object.assign({}, o, { p: 1 }), -40, 181, 80, '2 µm')));
        })));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('wall' === 'hypha' ? 'hypha' : 'hypha/' + ('wall' === 'nucleus' ? 'nuclei' : 'wall')) : 'yeast/' + 'wall', () => (H.call(ctx, o, 'wall', 508, 352, 48, 233, 'Cell wall')));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('nucleus' === 'hypha' ? 'hypha' : 'hypha/' + ('nucleus' === 'nucleus' ? 'nuclei' : 'nucleus')) : 'yeast/' + 'nucleus', () => (H.call(ctx, o, 'nucleus', 601, 375, 48, 506, 'Nucleus')));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('bud' === 'hypha' ? 'hypha' : 'hypha/' + ('bud' === 'nucleus' ? 'nuclei' : 'bud')) : 'yeast/' + 'bud', () => (H.call(ctx, o, 'bud', bx, by, 928, 233, 'Growing bud')));
        window.EXPLAIN.parts.link(ctx, "label", 'label', hypha ? ('vacuole' === 'hypha' ? 'hypha' : 'hypha/' + ('vacuole' === 'nucleus' ? 'nuclei' : 'vacuole')) : 'yeast/' + 'vacuole', () => (H.call(ctx, o, 'vacuole', 669, 409, 928, 506, 'Vacuole')));
        window.EXPLAIN.parts.leaf(ctx, "label-example-mother-diameter-6-m-bud-growth-only-nuclear-division-omi", 'label', () => (H.note(ctx, o, 'Example mother diameter 6 µm; bud growth only, nuclear division omitted.')));
      }
    });
  }
  K.register('fungus', { draw, scales });
})();
