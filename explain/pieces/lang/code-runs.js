/* EXPLAIN.langCodeRuns.draw(ctx, V, {p,t,labels,highlight,mode:'pipeline'|'routes'})
   operands:[2,3] (two digits 0..9), operator:'+'|'*' select a toy expression.
   Routes compare implementation
   strategies (not immutable language categories). highlight: stage index 0..4
   or 'compiled'|'interpreted'|'jit'. t animates transfer signals, not CPU timing. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function draw(ctx, V, options = {}) {
    const o = K.state(options);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    const operands = Array.isArray(o.operands) ? o.operands : [2, 3];
    const a = Math.floor(F.clamp(K.number(operands[0],{fallback:2}), 0, 9)), b = Math.floor(F.clamp(K.number(operands[1],{fallback:3}), 0, 9));
    const op = o.operator === '*' ? '*' : '+', result = op === '*' ? a * b : a + b;
    if (o.mode !== 'routes') {
      P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'How code runs', 'A toy expression; real toolchains add more stages.', o)));
      const xs = [140, 390, 640, 890, 1140];
      const names = ['Source', 'Tokens', 'Syntax tree', 'Bytecode', 'CPU'];
      xs.forEach((x, i) => { const _partC1091 = P.begin(ctx, ['source','tokens','syntax-tree','bytecode','cpu'][i], 'card', undefined); try {
        const p = K.progress(o.p,{i,n:5,spread:.48});
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(names[i]),x,y:225,p:P.progress(Object.assign({}, o, { p }).p),shadow:true, align: 'center' }))));
        if (i < 4) P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x + 100, 370], [xs[i + 1] - 100, 370]], p)));
        if (i === 0) P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 370, 180, 140, [a + ' ' + op + ' ' + b], p, C.teal, P.hot(null, o.highlight === i))));
        if (i === 1) {
          [a, op, b].forEach((s, j) => P.part(ctx, ['left-operand','operator','right-operand'][j], 'cell', () => (P.leaf(ctx, "card", 'card', () => (H.card(ctx, x - 66 + j * 66, 370, 58, 70, [s], p, C.blue, P.hot(null, o.highlight === i)))))));
        }
        if (i === 2) {
          P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x, 330], [x - 56, 395]], p))); P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x, 330], [x + 56, 395]], p)));
          P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 310, 64, 60, [op], p, C.teal, P.hot(null, o.highlight === i))));
          P.leaf(ctx, "card", 'card', () => (H.card(ctx, x - 56, 420, 64, 60, [a], p, C.blue))); P.leaf(ctx, "card", 'card', () => (H.card(ctx, x + 56, 420, 64, 60, [b], p, C.blue)));
        }
        if (i === 3) P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 370, 190, 170, ['PUSH ' + a, 'PUSH ' + b, op === '*' ? 'MUL' : 'ADD'], p, C.tealDk, P.hot(null, o.highlight === i))));
        if (i === 4) {
          P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 370, 170, 140, ['CPU', result], p, C.blue, P.hot(null, o.highlight === i))));
          for (let j = 0; j < 5; j++) {
            H.pop(ctx, x - 56 + j * 28, 287, p, () => P.leaf(ctx, "box", 'card', () => (H.box(ctx, -4, 0, 8, 12, C.blueLt))));
            H.pop(ctx, x - 56 + j * 28, 441, p, () => P.leaf(ctx, "box", 'card', () => (H.box(ctx, -4, 0, 8, 12, C.blueLt))));
          }
        }
      } finally { P.end(_partC1091); } });
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:986,y:370,lx:780,ly:550,text:'VM runs on the CPU',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
      P.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Schematic: toy stack bytecode, not actual machine instructions.', o)));
    } else {
      P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Three ways to execute code', 'Examples of strategies; one runtime can combine them.', o)));
      const rows = [
        { id: 'compiled', name: 'Compiled', y: 230, labels: ['Source', 'Compiler', 'Machine code', 'CPU'] },
        { id: 'interpreted', name: 'Interpreted', y: 390, labels: ['Bytecode', 'Interpreter', 'CPU'] },
        { id: 'jit', name: 'JIT', y: 550, labels: ['Bytecode', 'Hot code', 'JIT compiler', 'Machine code'] },
      ];
      rows.forEach((r, ri) => { const _partC3082 = P.begin(ctx, r.id, 'group', undefined); try {
        const p = K.progress(o.p,{i:ri,n:3,spread:.48}), xs = [390, 630, 870, 1110];
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(r.name),x:48,y:r.y + 12,p:P.progress(Object.assign({}, o, { p }).p),shadow:true}))));
        r.labels.forEach((s, i) => { const _partC3258 = P.begin(ctx, 'step-'+(i+1), 'card', undefined); try {
          if (i) { P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[xs[i - 1] + 108, r.y], [xs[i] - 108, r.y]], p))); P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[xs[i - 1] + 108, r.y], [xs[i] - 108, r.y]], o, ri * 0.2))); }
          P.leaf(ctx, "card", 'card', () => (H.card(ctx, xs[i], r.y, 216, 96, (s === 'Machine code' ? ['Machine', 'code'] : [s]), p, i % 2 ? C.blue : C.tealDk, P.hot(null, o.highlight === r.id))));
        } finally { P.end(_partC3258); } });
      } finally { P.end(_partC3082); } });
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:1110,y:594,lx:830,ly:631,text:'then CPU execution',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
      P.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Simplified: front ends omitted; interpreters can also execute trees.', o)));
    }
    });
  }
  K.register('langCodeRuns',{ draw });
})();
