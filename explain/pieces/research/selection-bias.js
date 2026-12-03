/* EXPLAIN.selectionBias.draw(ctx,V,{p,t,labels,highlight,groups,selected:[4,12],title}).
   groups: two short labels; 20 members per illustrative group, selected counts
   0..20 each. highlight:source|selection|sample. Counts describe this toy example. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('selectionBias', function (ctx, S) {
    const g = H.arr(S.groups, ['Group A', 'Group B']), raw = H.arr(S.selected, [4, 12]), selected = [H.int(raw[0], 4, 0, 20), H.int(raw[1], 12, 0, 20)];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Selection bias', 'Who gets included can distort the picture')));
    for (let j = 0; j < 2; j++) { const _partToken2 = window.EXPLAIN.parts.begin(ctx, String('source'), 'group'); try {
      const y = 205 + j * 195, col = j ? C.blueLt : C.tealLt;
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, S, H.str(g[j], 'Group ' + (j + 1)) + ': 20', 65, y - 25, { color: H.on(S, 'source') ? C.coral : C.text })));
      for (let i = 0; i < 20; i++) H.item(ctx, S, i, 20, 85 + i % 10 * 36, y + Math.floor(i / 10) * 45, () => window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 85 + i % 10 * 36, y + Math.floor(i / 10) * 45, 9, col))));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, S, 'Included: ' + selected[j], 850, y - 25)));
      for (let i = 0; i < selected[j]; i++) H.item(ctx, S, i, Math.max(1, selected[j]), 870 + i % 10 * 34, y + Math.floor(i / 10) * 45, () => window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 870 + i % 10 * 34, y + Math.floor(i / 10) * 45, 9, col))));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('selection'), 'edge', () => (H.arrow(ctx, S, 'selection', [[460, y + 15], [540, y + 15]], j, 2))); window.EXPLAIN.parts.part(ctx, 'edge-' + String('sample'), 'edge', () => (H.arrow(ctx, S, 'sample', [[760, y + 15], [825, y + 15]], j, 2)));
    } finally { window.EXPLAIN.parts.end(_partToken2); } }
    window.EXPLAIN.parts.part(ctx, String('selection'), 'card', () => (H.card(ctx, S, 'selection', 550, 185, 200, 330, (selected[0] === selected[1] ? 'Equal' : 'Unequal') + '\ninclusion', 1, 3)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('sample'), 'label', () => (H.nameCall(ctx, S, 'sample', 890, 430, 820, 555, 'Selected sample')));
    window.EXPLAIN.parts.leaf(ctx, "label-note", 'label', () => (H.note(ctx, S, (selected[0] === selected[1] ? 'Illustrative counts: equal inclusion in these two groups.' : 'Illustrative counts: inclusion differs between these groups.') + '\nBias depends on how selection relates to the study question.')));
  });
})();
