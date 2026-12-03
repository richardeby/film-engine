/* EXPLAIN.kishotenketsu.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   examples:[four short strings]}). highlight: ki|sho|ten|ketsu or 0..3.
   Four-part introduction/development/turn/conclusion; conflict is optional.
   Uses an original non-conflict vignette; cards indicate order, not equal duration. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const keys = ['ki', 'sho', 'ten', 'ketsu'];
  const names = ['Ki', 'Sho', 'Ten', 'Ketsu'], roles = ['Introduction', 'Development', 'Turn', 'Conclusion'];
  const examples = ['A quiet garden.', 'Seeds drift\nover the wall.', 'Next door:\nnew flowers.', 'Two gardens,\none spring.'];
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Kishotenketsu', 'Four-part composition; conflict can appear but is not required.')));
    for (let i = 0; i < 4; i++) { const _partToken2 = window.EXPLAIN.parts.begin(ctx, String(keys[i]), 'card'); try {
      const x = 54 + i * 306, p = window.EXPLAIN.parts.progress(H.st(s, i, 4)), h = H.hi(s, keys[i], i);
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 175, 264, 391, p, i === 2 ? C.blue : C.teal, h)));
      if (i < 3) window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[x + 272, 367], [x + 295, 367]], window.EXPLAIN.parts.progress(H.st(s, i + 1, 4)), C.amber)));
      // Seed/flower motif: reinterpret the same shape rather than invent a crisis.
      const cx = x + 132, cy = 369;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[cx, cy + 42], [cx, cy - 7]], p, C.tealLt, 5)));
      for (let k = 0; k < (i < 2 ? 3 : 6); k++) { const _partToken7 = window.EXPLAIN.parts.begin(ctx, 'detail-' + k, 'group'); try {
        const a = k * F.TAU / (i < 2 ? 3 : 6), r = i < 2 ? 18 : 24;
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, cx + Math.cos(a) * r, cy - 20 + Math.sin(a) * r, 8, window.EXPLAIN.parts.progress(H.st(s, i, 4)), C.blueLt, s.t)));
      } finally { window.EXPLAIN.parts.end(_partToken7); } }
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, cx, cy - 20, 9, p, C.amber, s.t, h)));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-names-i", 'label', () => (H.text(ctx, names[i], cx, 233, p, { size: 44, align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-roles-i", 'label', () => (H.stageName(ctx, s, [cx, cy + 42], x + 16, 296, roles[i], p, { color: h ? C.coral : C.tealLt })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, Array.isArray(s.examples) ? H.str(s.examples[i], examples[i]) : examples[i], cx, 482, p, { align: 'center', weight: 400 })));
      }
    } finally { window.EXPLAIN.parts.end(_partToken2); } }
  }); }
  H.register('kishotenketsu', draw, { keys, examples });
})();
