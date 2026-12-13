/* EXPLAIN.langParadigms.draw(ctx,V,{p,t,labels,highlight,values:[2,3,5],step})
   Three styles of the SAME task: sum a sequence of at most 3 small integers.
   Runnable semantics are represented by explicitly labelled pseudocode.
   t advances one accumulation per second; step overrides it (0..values.length).
   Highlight: 'imperative'|'object'|'functional'. Not a taxonomy of languages. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function state(values, step) {
    values = H.numbers(values, [2, 3, 5], 3);
    const n = Math.floor(F.clamp(K.number(step), 0, values.length));
    return { values, n, total: values.slice(0, n).reduce((a, b) => a + b, 0) };
  }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), s = state(o.values, K.number(o.step,{fallback:o.t}));
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'One task, three programming styles', 'Sum xs = [' + s.values.join(', ') + ']  |  Pseudocode, not language syntax', o)));
    const cols = [
      { id: 'imperative', name: 'Imperative', x: 48, code: ['total = 0', 'for x in xs:', '  total += x'], caption: 'Update a variable' },
      { id: 'object', name: 'Object-oriented', x: 448, code: ['class Counter:', '  total = 0', '  add(x):', '    total += x', 'c = Counter()', 'for x in xs:', '  c.add(x)'], caption: 'State + methods' },
      { id: 'functional', name: 'Functional', x: 848, code: ['add(a,b) = a+b', 'total = fold(', '  add, 0, xs', ')'], caption: 'Fold with a function' },
    ];
    cols.forEach((col, i) => { const _partC1537 = P.begin(ctx, col.id, 'card', undefined); try {
      const p = K.progress(o.p,{i,n:3,spread:.48}), q = Object.assign({}, o, { p });
      H.pop(ctx, col.x, 155, p, () => P.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 380, 405, C.ink, P.hot(null, o.highlight === col.id) ? C.amber : C.tealDk))));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(col.name),x:col.x + 16,y:202,p:P.progress(q.p),shadow:true}))));
      col.code.forEach((line, j) => P.part(ctx, 'row-'+(j+1), 'row', () => (P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(line),x:col.x + 16,y:255 + j * 42,p:P.progress(q.p),shadow:true, color: j === 0 ? C.tealLt : C.text })))))));
      P.leaf(ctx, "card", 'card', () => (H.card(ctx, col.x + 190, 602, 220, 62, [s.total], p, C.blue, P.hot(null, o.highlight === col.id))));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:col.x + 300,y:535,lx:col.x + 12,ly:645,text:col.caption,color:FLAT.C.amber,p:P.progress(q.p),t:q.t,labels:q.labels!==false}))));
    } finally { P.end(_partC1537); } });
    });
  }
  K.register('langParadigms',{ draw, state });
})();
