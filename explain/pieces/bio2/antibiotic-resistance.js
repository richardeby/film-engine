/* EXPLAIN.antibioticResistance.draw(ctx,V,{p,t,labels,highlight,treatment:0..2}).
   Illustrative before -> antibiotic exposure -> reproduction panels, no clinical
   rates. treatment=0/1/2 reveals successive stages (default 2).
   highlight: variation|selection|inheritance. Resistant cells have coral rings
   FROM THE START; no bacterium changes colour on exposure. snapshots() records
   exact toy counts; no claim that antibiotics kill every susceptible cell. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const DATA = [
    { id: 'variation', label: '1  Before exposure', susceptible: 10, resistant: 2, caption: '2 resistant / 12' },
    { id: 'selection', label: '2  During exposure', susceptible: 0, resistant: 2, caption: '2 survivors' },
    { id: 'inheritance', label: '3  Descendants', susceptible: 0, resistant: 12, caption: '12 resistant / 12' },
  ];
  function bacterium(ctx, x, y, resistant, t, i) {
    const yy = y + Math.sin(t * 1.3 + i) * 2;
    window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, x - 25, yy - 13, 50, 26, C.tealDk, resistant ? C.coral : C.tealLt, 13)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 10, yy], [x - 4, yy - 5], [x + 4, yy + 5], [x + 10, yy]], C.blueLt, 2.5)));
    if (resistant) window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, x + 13, yy - 2, 3, 3, C.coral)));
  }
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const treatment = F.clamp(K.num(o.treatment, 2), 0, 2);
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Antibiotic resistance is evolution in action', 'Resistant bacteria survive and can pass resistance to descendants')));
      DATA.forEach((d, k) => { return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
        const p = H.build(o, k, 3) * (k === 0 ? 1 : F.clamp(treatment - k + 1));
        const x = 48 + 417 * k, a = Object.assign({}, o, { p });
        window.EXPLAIN.parts.leaf(ctx, d.id, 'group', () => (H.pop(ctx, x + 175, 376, p, () => {
          window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.box(ctx, -175, -133, 350, 266, C.navy, H.level(o, d.id) ? C.coral : C.dusk)));
          for (let i = 0; i < 12; i++) {
            const xx = -120 + (i % 4) * 80, yy = -67 + Math.floor(i / 4) * 71;
            const resistant = k === 2 || i < 2;
            if (k === 1 && !resistant) {
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 9, yy - 9], [xx + 9, yy + 9]], C.textDim, 3)));
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 9, yy + 9], [xx + 9, yy - 9]], C.textDim, 3)));
            } else bacterium(ctx, xx, yy, resistant, o.t, i);
          }
        })));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.cardName(ctx, a, d.id, x + 175, 251, x, 195, d.label)));
        window.EXPLAIN.parts.leaf(ctx, "label-caption", 'label', () => (H.content(ctx, a, d.caption, x + 175, 561, { align: 'center' })));
        if (k > 0) window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, a, [[x - 53, 376], [x - 14, 376]])));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-coral-rings-existing-resistance-exposure-selects-cells-reproduce", 'label', () => (H.note(ctx, o, 'Coral rings = existing resistance. Exposure selects; cells reproduce.', 633)));
      window.EXPLAIN.parts.leaf(ctx, "label-illustrative-counts-mutation-and-gene-transfer-can-supply-variat", 'label', () => (H.note(ctx, o, 'Illustrative counts; mutation and gene transfer can supply variation.')));
    });
  }
  K.register('antibioticResistance', { draw, snapshots: () => DATA.map((d) => Object.assign({}, d)) });
})();
