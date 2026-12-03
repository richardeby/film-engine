/* EXPLAIN.langCodeRuns.draw(ctx, V, {p,t,labels,highlight,mode:'pipeline'|'routes'})
   operands:[2,3] (two digits 0..9), operator:'+'|'*' select a toy expression.
   Routes compare implementation
   strategies (not immutable language categories). highlight: stage index 0..4
   or 'compiled'|'interpreted'|'jit'. t animates transfer signals, not CPU timing. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options);
    const operands = Array.isArray(o.operands) ? o.operands : [2, 3];
    const a = Math.floor(F.clamp(H.num(operands[0], 2), 0, 9)), b = Math.floor(F.clamp(H.num(operands[1], 3), 0, 9));
    const op = o.operator === '*' ? '*' : '+', result = op === '*' ? a * b : a + b;
    if (o.mode !== 'routes') {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'How code runs', 'A toy expression; real toolchains add more stages.', o)));
      const xs = [140, 390, 640, 890, 1140];
      const names = ['Source', 'Tokens', 'Syntax tree', 'Bytecode', 'CPU'];
      xs.forEach((x, i) => { const _partC1091 = window.EXPLAIN.parts.begin(ctx, ['source','tokens','syntax-tree','bytecode','cpu'][i], 'card', undefined); try {
        const p = window.EXPLAIN.parts.progress(H.part(o, i, 5));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, names[i], x, 225, Object.assign({}, o, { p }), { align: 'center' })));
        if (i < 4) window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x + 100, 370], [xs[i + 1] - 100, 370]], p)));
        if (i === 0) window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 370, 180, 140, [a + ' ' + op + ' ' + b], p, C.teal, window.EXPLAIN.parts.hot(null, o.highlight === i))));
        if (i === 1) {
          [a, op, b].forEach((s, j) => window.EXPLAIN.parts.part(ctx, ['left-operand','operator','right-operand'][j], 'cell', () => (window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x - 66 + j * 66, 370, 58, 70, [s], p, C.blue, window.EXPLAIN.parts.hot(null, o.highlight === i)))))));
        }
        if (i === 2) {
          window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x, 330], [x - 56, 395]], p))); window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x, 330], [x + 56, 395]], p)));
          window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 310, 64, 60, [op], p, C.teal, window.EXPLAIN.parts.hot(null, o.highlight === i))));
          window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x - 56, 420, 64, 60, [a], p, C.blue))); window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x + 56, 420, 64, 60, [b], p, C.blue)));
        }
        if (i === 3) window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 370, 190, 170, ['PUSH ' + a, 'PUSH ' + b, op === '*' ? 'MUL' : 'ADD'], p, C.tealDk, window.EXPLAIN.parts.hot(null, o.highlight === i))));
        if (i === 4) {
          window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 370, 170, 140, ['CPU', result], p, C.blue, window.EXPLAIN.parts.hot(null, o.highlight === i))));
          for (let j = 0; j < 5; j++) {
            H.pop(ctx, x - 56 + j * 28, 287, p, () => window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, -4, 0, 8, 12, C.blueLt))));
            H.pop(ctx, x - 56 + j * 28, 441, p, () => window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, -4, 0, 8, 12, C.blueLt))));
          }
        }
      } finally { window.EXPLAIN.parts.end(_partC1091); } });
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, 986, 370, 780, 550, 'VM runs on the CPU')));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Schematic: toy stack bytecode, not actual machine instructions.', o)));
    } else {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Three ways to execute code', 'Examples of strategies; one runtime can combine them.', o)));
      const rows = [
        { id: 'compiled', name: 'Compiled', y: 230, labels: ['Source', 'Compiler', 'Machine code', 'CPU'] },
        { id: 'interpreted', name: 'Interpreted', y: 390, labels: ['Bytecode', 'Interpreter', 'CPU'] },
        { id: 'jit', name: 'JIT', y: 550, labels: ['Bytecode', 'Hot code', 'JIT compiler', 'Machine code'] },
      ];
      rows.forEach((r, ri) => { const _partC3082 = window.EXPLAIN.parts.begin(ctx, r.id, 'group', undefined); try {
        const p = window.EXPLAIN.parts.progress(H.part(o, ri, 3)), xs = [390, 630, 870, 1110];
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, r.name, 48, r.y + 12, Object.assign({}, o, { p }))));
        r.labels.forEach((s, i) => { const _partC3258 = window.EXPLAIN.parts.begin(ctx, 'step-'+(i+1), 'card', undefined); try {
          if (i) { window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[xs[i - 1] + 108, r.y], [xs[i] - 108, r.y]], p))); window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[xs[i - 1] + 108, r.y], [xs[i] - 108, r.y]], o, ri * 0.2))); }
          window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, xs[i], r.y, 216, 96, (s === 'Machine code' ? ['Machine', 'code'] : [s]), p, i % 2 ? C.blue : C.tealDk, window.EXPLAIN.parts.hot(null, o.highlight === r.id))));
        } finally { window.EXPLAIN.parts.end(_partC3258); } });
      } finally { window.EXPLAIN.parts.end(_partC3082); } });
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, 1110, 594, 830, 631, 'then CPU execution')));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Simplified: front ends omitted; interpreters can also execute trees.', o)));
    }
    H.end(ctx);
  }
  H.register('langCodeRuns', { draw });
})();
