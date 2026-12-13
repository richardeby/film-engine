/* EXPLAIN.marketStructures.draw(ctx,V,{p,t,labels,highlight}).
   highlight: competition | monopolistic | oligopoly | monopoly.
   Four reusable textbook categories; icons are symbolic seller counts, not
   market-share estimates. No ranking of desirability or particular industry.
   TYPES is exposed for reuse in other layouts. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  const TYPES = [
    { key: 'competition', title: 'Perfect competition', lines: ['Many; identical product', 'Price takers; free entry'], n: 7 },
    { key: 'monopolistic', title: 'Monopolistic competition', lines: ['Many; differentiated', 'Some price-setting power'], n: 7 },
    { key: 'oligopoly', title: 'Oligopoly', lines: ['Few; strategic interaction', 'Substantial entry barriers'], n: 3 },
    { key: 'monopoly', title: 'Monopoly', lines: ['One; no close substitute', 'High entry barriers'], n: 1 }
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o, 'Market structures', 'Textbook categories within a defined market')) return;
    TYPES.forEach((a, i) => window.EXPLAIN.parts.part(ctx,String(a.key),'group',()=> (H.item(ctx, o, i, 4, () => {
      const x = 56 + (i % 2) * 596, y = 174 + Math.floor(i / 2) * 235;
      H.box(ctx, x, y, 572, 211, i % 2 ? C.blue : C.teal, H.on(o, a.key), K.num(o.t, 0) + i);
      for (let j = 0; j < a.n; j++) {
        const xx = x + 34 + j * 36;
        ctx.fillStyle = i === 1 && j % 2 ? C.blueLt : C.tealLt;
        ctx.beginPath(); F.rrect(ctx, xx, y + 77, i === 3 ? 70 : 24, 25, i === 1 ? 3 + j % 3 * 4 : 5); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      }
      H.nameCall(ctx, [x + 46, y + 90], x + 24, y + 52, a.title, null, o, i % 2 ? C.blueLt : C.tealLt);
      H.lines(ctx, a.lines, x + 24, y + 149, o, { size: 36, color: C.textDim });
    }))));
    H.end(ctx, o, 'Simplified ideal types; market power also depends on demand.');
  }
  K.register('marketStructures', { draw, TYPES });
})();
