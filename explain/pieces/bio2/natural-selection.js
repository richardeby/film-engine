/* EXPLAIN.naturalSelection.draw(ctx, V, {p,t,labels,highlight,stage:0..3}).
   A four-stage hypothetical beetle example: variation, selection, inheritance,
   later generations. stage continuously reveals each next panel, never changes
   an individual's colour. Default stage=3. highlight: variation|selection|
   inheritance|time. snapshots() exposes exact illustrative counts. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const DATA = [
    { id: 'variation', label: '1  Variation', light: 6, dark: 6, caption: '6 light : 6 dark' },
    { id: 'selection', label: '2  Selection', light: 2, dark: 6, caption: '2 light : 6 dark' },
    { id: 'inheritance', label: '3  Inheritance', light: 3, dark: 9, caption: '3 light : 9 dark' },
    { id: 'time', label: '4  Over time', light: 1, dark: 11, caption: '1 light : 11 dark' },
  ];
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const stage = F.clamp(K.num(o.stage, 3), 0, 3);
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Natural selection', 'Heritable colour variation in a hypothetical beetle population')));
      DATA.forEach((d, k) => { return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
        const q = k === 0 ? 1 : F.clamp(stage - k + 1), p = H.build(o, k, 4) * q;
        const x = 48 + k * 308, a = Object.assign({}, o, { p });
        window.EXPLAIN.parts.leaf(ctx, d.id, 'group', () => (H.pop(ctx, x + 130, 385, p, () => {
          window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.box(ctx, -130, -137, 260, 292, C.navy, H.level(o, d.id) ? C.coral : C.dusk)));
          // Soil marks are decorative; colours represent light/dark variants.
          for (let j = 0; j < 18; j++) window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, -112 + (j % 6) * 44, -116 + Math.floor(j / 6) * 110, 3, 2, C.dusk)));
          for (let i = 0; i < 12; i++) {
            const xx = -82 + (i % 3) * 82, yy = -82 + Math.floor(i / 3) * 68;
            // Survival preserves each individual's original slot and colour.
            if (k === 1 && i >= 2 && i < 6) {
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 10, yy - 10], [xx + 10, yy + 10]], C.textDim, 3)));
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 10, yy + 10], [xx + 10, yy - 10]], C.textDim, 3)));
            } else {
              const light = k === 1 ? i < 6 : i < d.light;
              window.EXPLAIN.parts.leaf(ctx, "beetle", 'mark', () => (H.beetle(ctx, xx, yy, 0.62, light ? C.tealLt : C.tealDk, o.t, i)));
            }
          }
        })));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.cardName(ctx, a, d.id, x + 130, 255, x, 202, d.label)));
        window.EXPLAIN.parts.leaf(ctx, "label-caption", 'label', () => (H.content(ctx, a, d.caption, x + 130, 587, { align: 'center' })));
        if (k > 0) window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, a, [[x - 39, 388], [x - 14, 388]])));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-dark-beetles-survive-better-here-offspring-inherit-colour", 'label', () => (H.note(ctx, o, 'Dark beetles survive better here; offspring inherit colour.', 640)));
      window.EXPLAIN.parts.leaf(ctx, "label-illustrative-counts-generations-replace-one-another-no-recolouri", 'label', () => (H.note(ctx, o, 'Illustrative counts; generations replace one another. No recolouring.')));
    });
  }
  K.register('naturalSelection', { draw, snapshots: () => DATA.map((d) => Object.assign({}, d)) });
})();
