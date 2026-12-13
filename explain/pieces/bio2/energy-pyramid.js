/* EXPLAIN.energyPyramid.draw(ctx,V,{p,t,labels,highlight,efficiency:0..1,
     base:10000,unit:'kJ / m² / year',levels:[bottom,...top]}).
   Four levels maximum. values({base,efficiency,count}) returns unrounded data.
   Default 10% is a teaching approximation, not a universal constant. Widths
   are SCHEMATIC, not proportional to energy. highlight is a zero-based level
   id string ('0'..'3') or 'transfer'. All values are production per area/time. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const LEVELS = ['Producers', 'Primary consumers', 'Secondary consumers', 'Tertiary consumers'];
  function values(o = {}) {
    const base = Math.max(0, K.num(o.base, 10000)), e = K.unit(o.efficiency, 0.1);
    return Array.from({ length: Math.max(1, Math.min(4, Math.floor(K.num(o.count, 4)))) }, (_, i) => base * Math.pow(e, i));
  }
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const levels = Array.isArray(o.levels) && o.levels.length ? o.levels.slice(0, 4).map(String) : LEVELS;
      const e = K.unit(o.efficiency, 0.1), data = values(Object.assign({}, o, { count: levels.length }));
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Energy available declines up the food chain', 'Example production: ' + (o.unit || 'kJ / m² / year'))));
      window.EXPLAIN.parts.leaf(ctx, "label-band-widths-are-schematic", 'label', () => (H.text(ctx, o, 'Band widths are schematic', 48, 168, { color: C.textDim })));
      levels.forEach((label, i) => { return window.EXPLAIN.parts.part(ctx, 'level-' + label.toLowerCase().replace(/[^a-z0-9]+/g,'-'), 'bar', () => {
        const p = H.build(o, i, levels.length), y = 568 - i * 112, w = 580 - i * 125;
        window.EXPLAIN.parts.leaf(ctx, String(i), 'group', () => (H.pop(ctx, 368, y, p, () => {
          const col = [C.tealDk, C.teal, C.blue, C.dusk][i];
          window.EXPLAIN.parts.leaf(ctx, String(i), 'mark', () => (H.box(ctx, -w / 2, -42, w, 84, col, H.level(o, String(i)) ? C.coral : C.blueLt, 22)));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx, Object.assign({}, o, { p: 1 }), data[i].toLocaleString('en-US', { maximumFractionDigits: 2 }), 0, 14, { align: 'center', size: 40 })));
        })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.cardName(ctx, Object.assign({}, o, { p }), String(i), 368 + w / 2 - 12, y, 746, y + 9, label)));
        if (i < levels.length - 1) {
          window.EXPLAIN.parts.leaf(ctx, 'transfer', 'edge', () => (H.arrow(ctx, Object.assign({}, o, { p }), [[672, y - 9], [672, y - 94]], { color: H.level(o, 'transfer') ? C.coral : C.amber, width: 4 })));
          const u = F.mod(o.t * 0.45 + i * 0.27, 1);
          if (p >= 1) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 672, y - 9 - 85 * u, 13, C.amber, 0.4)));
        }
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, o, '≈ ' + Number((e * 100).toFixed(1)) + '% transferred per level', 48, 647)));
      window.EXPLAIN.parts.leaf(ctx, "label-efficiency-varies-heat-and-uneaten-material-leave-this-feeding-p", 'label', () => (H.note(ctx, o, 'Efficiency varies; heat and uneaten material leave this feeding path.', 701)));
    });
  }
  K.register('energyPyramid', { draw, values });
})();
