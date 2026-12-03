/* EXPLAIN.langParadigms.draw(ctx,V,{p,t,labels,highlight,values:[2,3,5],step})
   Three styles of the SAME task: sum a sequence of at most 3 small integers.
   Runnable semantics are represented by explicitly labelled pseudocode.
   t advances one accumulation per second; step overrides it (0..values.length).
   Highlight: 'imperative'|'object'|'functional'. Not a taxonomy of languages. */
(function () {
  'use strict';
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function state(values, step) {
    values = H.numbers(values, [2, 3, 5], 3);
    const n = Math.floor(F.clamp(H.num(step), 0, values.length));
    return { values, n, total: values.slice(0, n).reduce((a, b) => a + b, 0) };
  }
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), s = state(o.values, H.num(o.step, o.t));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'One task, three programming styles', 'Sum xs = [' + s.values.join(', ') + ']  |  Pseudocode, not language syntax', o)));
    const cols = [
      { id: 'imperative', name: 'Imperative', x: 48, code: ['total = 0', 'for x in xs:', '  total += x'], caption: 'Update a variable' },
      { id: 'object', name: 'Object-oriented', x: 448, code: ['class Counter:', '  total = 0', '  add(x):', '    total += x', 'c = Counter()', 'for x in xs:', '  c.add(x)'], caption: 'State + methods' },
      { id: 'functional', name: 'Functional', x: 848, code: ['add(a,b) = a+b', 'total = fold(', '  add, 0, xs', ')'], caption: 'Fold with a function' },
    ];
    cols.forEach((col, i) => { const _partC1537 = window.EXPLAIN.parts.begin(ctx, col.id, 'card', undefined); try {
      const p = window.EXPLAIN.parts.progress(H.part(o, i, 3)), q = Object.assign({}, o, { p });
      H.pop(ctx, col.x, 155, p, () => window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 380, 405, C.ink, window.EXPLAIN.parts.hot(null, o.highlight === col.id) ? C.amber : C.tealDk))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, col.name, col.x + 16, 202, q)));
      col.code.forEach((line, j) => window.EXPLAIN.parts.part(ctx, 'row-'+(j+1), 'row', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, line, col.x + 16, 255 + j * 42, q, { color: j === 0 ? C.tealLt : C.text }))))));
      window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, col.x + 190, 602, 220, 62, [s.total], p, C.blue, window.EXPLAIN.parts.hot(null, o.highlight === col.id))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, q, col.x + 300, 535, col.x + 12, 645, col.caption)));
    } finally { window.EXPLAIN.parts.end(_partC1537); } });
    H.end(ctx);
  }
  H.register('langParadigms', { draw, state });
})();
