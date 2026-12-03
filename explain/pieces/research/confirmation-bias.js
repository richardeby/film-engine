/* EXPLAIN.confirmationBias.draw(ctx,V,{p,t,labels,highlight,mode,title}).
   mode:'selective'|'balanced'; highlight:belief|support|challenge|review.
   Document icons are evidence examples, not proof counts or quality scores. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('confirmationBias', function (ctx, S) {
    const balanced = S.mode === 'balanced';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Confirmation bias', balanced ? 'Deliberately examine evidence that challenges the belief' : 'Favouring evidence that agrees with an existing belief')));
    window.EXPLAIN.parts.part(ctx, String('belief'), 'card', () => (H.card(ctx, S, 'belief', 65, 245, 285, 150, 'Existing\nbelief', 0, 3)));
    window.EXPLAIN.parts.part(ctx, String('support'), 'card', () => (H.card(ctx, S, 'support', 510, 175, 310, 120, 'Supporting\nevidence', 1, 3)));
    window.EXPLAIN.parts.part(ctx, String('challenge'), 'card', () => (H.card(ctx, S, 'challenge', 510, 425, 310, 120, 'Challenging\nevidence', 1, 3, C.indigo)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('support'), 'edge', () => (H.arrow(ctx, S, 'support', [[350, 285], [495, 235]], 1, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('challenge'), 'edge', () => (H.arrow(ctx, S, 'challenge', [[350, 365], [495, 485]], 1, 3, balanced ? undefined : [8, 8])));
    window.EXPLAIN.parts.part(ctx, String('review'), 'card', () => (H.card(ctx, S, 'review', 945, 245, 270, 160, balanced ? 'Weigh both\non quality' : 'Selective\nattention', 2, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('support'), 'edge', () => (H.arrow(ctx, S, 'support', [[820, 235], [930, 290]], 2, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('challenge'), 'edge', () => (H.arrow(ctx, S, 'challenge', [[820, 485], [930, 380]], 2, 3, balanced ? undefined : [8, 8])));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('challenge'), 'label', () => (H.call(ctx, S, 'challenge', 875, 435, 1195, 585, balanced ? 'Test alternatives' : 'Often discounted', null, 'left')));
    window.EXPLAIN.parts.leaf(ctx, "label-search-interpretation-and-memory-can-all-be-selective-contra", 'label', () => (H.note(ctx, S, 'Search, interpretation and memory can all be selective.\nContrary evidence still needs the same quality checks.')));
  });
})();
