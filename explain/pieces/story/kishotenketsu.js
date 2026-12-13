/* EXPLAIN.kishotenketsu.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   examples:[four short strings]}). highlight: ki|sho|ten|ketsu or 0..3.
   Four-part introduction/development/turn/conclusion; conflict is optional.
   Uses an original non-conflict vignette; cards indicate order, not equal duration. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const keys = ['ki', 'sho', 'ten', 'ketsu'];
  const names = ['Ki', 'Sho', 'Ten', 'Ketsu'], roles = ['Introduction', 'Development', 'Turn', 'Conclusion'];
  const examples = ['A quiet garden.', 'Seeds drift\nover the wall.', 'Next door:\nnew flowers.', 'Two gardens,\none spring.'];
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Kishotenketsu', 'Four-part composition; conflict can appear but is not required.')));
    for (let i = 0; i < 4; i++) { const _partToken2 = R.begin(ctx, String(keys[i]), 'card'); try {
      const x = 54 + i * 306, p = R.progress(K.progress(s.p,{i,n:4,spread:.5})), h = K.hot(s.highlight,{id:keys[i],index:i});
      R.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 175, 264, 391, p, i === 2 ? C.blue : C.teal, h)));
      if (i < 3) R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[x + 272, 367], [x + 295, 367]], R.progress(K.progress(s.p,{i:i + 1,n:4,spread:.5})), C.amber)));
      // Seed/flower motif: reinterpret the same shape rather than invent a crisis.
      const cx = x + 132, cy = 369;
      R.leaf(ctx, "line", 'edge', () => (K.path(ctx,{points:[[cx, cy + 42], [cx, cy - 7]],p:F.ease.out(p),trim:true,stroke:C.tealLt,width:5})));
      for (let k = 0; k < (i < 2 ? 3 : 6); k++) { const _partToken7 = R.begin(ctx, 'detail-' + k, 'group'); try {
        const a = k * F.TAU / (i < 2 ? 3 : 6), r = i < 2 ? 18 : 24;
        R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, cx + Math.cos(a) * r, cy - 20 + Math.sin(a) * r, 8, R.progress(K.progress(s.p,{i,n:4,spread:.5})), C.blueLt, s.t)));
      } finally { R.end(_partToken7); } }
      R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, cx, cy - 20, 9, p, C.amber, s.t, h)));
       {
        R.leaf(ctx, "label-names-i", 'label', () => (H.text(ctx, names[i], cx, 233, p, { size: 44, align: 'center' })));
        R.leaf(ctx, "label-roles-i", 'label', () => (H.stageName(ctx, s, [cx, cy + 42], x + 16, 296, roles[i], p, { color: h ? C.coral : C.tealLt })));
        R.leaf(ctx, "label", 'label', () => (H.lines(ctx, Array.isArray(s.examples) ? H.str(s.examples[i], examples[i]) : examples[i], cx, 482, p, { align: 'center', weight: 400 })));
      }
    } finally { R.end(_partToken2); } }
  }); }
  K.register('kishotenketsu',{draw, keys, examples });
})();
