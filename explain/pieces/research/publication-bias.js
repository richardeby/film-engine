/* EXPLAIN.publicationBias.draw(ctx,V,{p,t,labels,highlight,mode,data,title}).
   mode:'all'|'selected' (default); data:[{effect,se,published}], se>0, <=300.
   Synthetic default uses paired normal deviations and illustrative one-sided
   selection: effect/se>1.96. Hollow = simulated unpublished, solid = published.
   Funnel bounds: effect=0 +/-1.96*SE, not CIs for individual points. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  function example() {
    const R = F.rng(12), a = [];
    for (let i = 0; i < 22; i++) { const se = 0.08 + i / 21 * 0.92, z = Math.abs(H.normal(R));
      for (const sign of [-1, 1]) { const effect = sign * z * se; a.push({ effect, se, published: se < 0.32 || effect / se > 1.96 }); }
    } return a;
  }
  H.register('publicationBias', function (ctx, S) {
    const data = H.arr(S.data, example()).filter(q => q && Number.isFinite(q.effect) && Number.isFinite(q.se) && q.se > 0).slice(0, 300);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Publication bias and a funnel plot', 'Selective availability can change the visible evidence')));
    if (!data.length) { window.EXPLAIN.parts.leaf(ctx, "label-no-valid-study-estimates", 'label', () => (H.text(ctx, S, 'No valid study estimates', 80, 310))); return; }
    const maxSE = Math.max(...data.map(q => q.se)), bound = Math.max(2 * maxSE, ...data.map(q => Math.abs(q.effect))) * 1.08;
    const mx = x => 550 + x / bound * 370, my = se => 185 + se / maxSE * 315;
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[mx(-1.96 * maxSE), 500], [550, 185], [mx(1.96 * maxSE), 500]], C.blueLt, 2, [6, 6])));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[550, 175], [550, 510]], C.dusk, 2)));
    data.forEach((q, i) => H.item(ctx, S, i, data.length, mx(q.effect), my(q.se), () => {
      const hidden = S.mode !== 'all' && q.published === false;
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, mx(q.effect), my(q.se), 6.5, hidden ? C.textDim : H.on(S, 'published') ? C.coral : C.tealLt, hidden)));
    }));
    window.EXPLAIN.parts.leaf(ctx, "axis", 'axis', () => (H.axis(ctx, S, { x: 180, y: 510, w: 740 }, [[0, H.fmt(-bound, 1)], [0.5, '0'], [1, H.fmt(bound, 1)]], 'Estimated effect')));
    window.EXPLAIN.parts.leaf(ctx, "label-se", 'label', () => (H.content(ctx, S, 'SE', 55, 244))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, '0', 85, 190))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, H.fmt(maxSE), 65, 506)));
    window.EXPLAIN.parts.leaf(ctx, "label-more-precise", 'label', () => (H.text(ctx, S, 'More precise', 955, 210))); window.EXPLAIN.parts.leaf(ctx, "label-less-precise", 'label', () => (H.text(ctx, S, 'Less precise', 955, 500)));
    if (S.labels || S.mode !== 'all') window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, S.mode === 'all' ? 'All studies\nshown solid' : 'Solid: available\nHollow: missing', 950, 320)));
    window.EXPLAIN.parts.leaf(ctx, "label-note", 'label', () => (H.note(ctx, S, (S.data === undefined ? 'Synthetic example' : 'Supplied studies') + '; dashed funnel: 0 ± 1.96 × SE.\nAsymmetry has other causes; it does not prove publication bias.')));
  }, { example });
})();
