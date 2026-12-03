/* EXPLAIN.langMemory.draw(ctx,V,{p,t,labels,highlight,phase,objects,roots,transientRoots})
   phase:'live'|'release'|'mark'|'sweep'; otherwise t: 0..2 live,2..3 release,
   3..5 mark,>=5 sweep. Four-object illustrative tracing collector, no compaction.
   .make({objects:[{id,refs:[id]}],roots:[id],transientRoots:[id]}) returns reachability.
   Up to four unique short IDs. highlight is object ID. Stack/heap are schematic;
   object placement is a language/runtime choice, not a universal physical map. */
(function () {
  'use strict';
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function make(o = {}) {
    const defaults = [{ id: 'A', refs: ['B'] }, { id: 'B', refs: ['A'] }, { id: 'C', refs: ['D'] }, { id: 'D', refs: ['C'] }];
    const source = Array.isArray(o.objects) ? o.objects : defaults, objects = [], ids = new Set();
    source.slice(0, 4).forEach((q) => { if (!q || typeof q.id !== 'string' || !q.id.length || q.id.length > 4 || ids.has(q.id)) return; ids.add(q.id); objects.push({ id: q.id, refs: Array.isArray(q.refs) ? q.refs.slice(0, 4) : [] }); });
    objects.forEach((q) => { q.refs = Array.from(new Set(q.refs.filter((id) => ids.has(id)))); });
    const roots = (Array.isArray(o.roots) ? o.roots : ['A']).filter((id) => ids.has(id));
    const transientRoots = (Array.isArray(o.transientRoots) ? o.transientRoots : ['C']).filter((id) => ids.has(id));
    function reachable(from) {
      const seen = new Set(), pending = from.slice();
      while (pending.length) { const id = pending.pop(); if (seen.has(id)) continue; seen.add(id); const q = objects.find((v) => v.id === id); if (q) pending.push(...q.refs); }
      return Array.from(seen);
    }
    return { objects, roots, transientRoots, live: reachable(roots.concat(transientRoots)), marked: reachable(roots) };
  }
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), m = make(o), phase = ['live', 'release', 'mark', 'sweep'].includes(o.phase) ? o.phase : o.t < 2 ? 'live' : o.t < 3 ? 'release' : o.t < 5 ? 'mark' : 'sweep';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Memory: stack, heap and references', 'Schematic tracing collector; stack frames hold roots into the heap.', o)));
    window.EXPLAIN.parts.fragment(ctx, "stack", 'card', null, () => (H.text(ctx, 'Call stack', 70, 190, o))); window.EXPLAIN.parts.fragment(ctx, "heap", 'card', null, () => (H.text(ctx, 'Heap', 725, 190, o)));
    window.EXPLAIN.parts.fragment(ctx, "stack", 'card', null, () => (H.pop(ctx, 55, 225, window.EXPLAIN.parts.progress(o.p), () => window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 350, 335, C.ink, C.tealDk))))));
    window.EXPLAIN.parts.fragment(ctx, "heap", 'card', null, () => (H.pop(ctx, 680, 225, window.EXPLAIN.parts.progress(o.p), () => window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 535, 335, C.ink, C.tealDk))))));
    const pos = [[790, 310], [1090, 310], [790, 475], [1090, 475]], point = (id) => pos[m.objects.findIndex((q) => q.id === id)];
    window.EXPLAIN.parts.link(ctx, 'main-frame', 'card', 'stack', () => (H.card(ctx, 230, 480, 290, 100, ['main frame'], window.EXPLAIN.parts.progress(H.part(o, 0, 4)), C.blue)));
    if (phase === 'live') window.EXPLAIN.parts.link(ctx, 'helper-frame', 'card', 'stack', () => (H.card(ctx, 230, 310, 290, 100, ['helper frame'], window.EXPLAIN.parts.progress(H.part(o, 1, 4)), C.tealDk)));
    else window.EXPLAIN.parts.link(ctx, 'returned', 'label', 'stack', () => ((H.annotationEnabled(o, "return-status") ? H.text(ctx, 'helper returned', 75, 315, o, { color: C.textDim }) : undefined)));
    const isFree = (id) => phase === 'sweep' && !m.marked.includes(id);
    m.objects.forEach((q, i) => {
      if (isFree(q.id)) return;
      q.refs.forEach((id) => { const _partC3042 = window.EXPLAIN.parts.begin(ctx, 'reference-'+q.id+'-to-'+id, 'edge', undefined, 'heap'); try {
        if (isFree(id)) return;
        const a = pos[i], b = point(id), dir = b[0] >= a[0] ? 1 : -1, y = a[1] + dir * 18;
        window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[a[0] + dir * 62, y], [b[0] - dir * 62, b[1] + dir * 18]], window.EXPLAIN.parts.progress(H.part(o, i, 4)), C.blueLt)));
      } finally { window.EXPLAIN.parts.end(_partC3042); } });
    });
    m.roots.forEach((id) => { const _partC3327 = window.EXPLAIN.parts.begin(ctx, 'root-'+id, 'edge', undefined); try { const b = point(id); window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[378, 480], [540, 480], [610, b[1]], [b[0] - 65, b[1]]], window.EXPLAIN.parts.progress(o.p), C.amber))); } finally { window.EXPLAIN.parts.end(_partC3327); } });
    if (phase === 'live') m.transientRoots.forEach((id) => { const _partC3499 = window.EXPLAIN.parts.begin(ctx, 'transient-root-'+id, 'edge', undefined); try { const b = point(id); window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[378, 310], [510, 310], [610, b[1]], [b[0] - 65, b[1]]], window.EXPLAIN.parts.progress(o.p), C.amber))); } finally { window.EXPLAIN.parts.end(_partC3499); } });
    m.objects.forEach((q, i) => { const _partC3644 = window.EXPLAIN.parts.begin(ctx, 'object-'+q.id, 'node', undefined, 'heap'); try {
      const p = window.EXPLAIN.parts.progress(H.part(o, i, 4)), [x, y] = pos[i], marked = m.marked.includes(q.id);
      if (isFree(q.id)) window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, 128, 90, ['free'], p, C.navy)));
      else window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, 128, 90, [q.id], p, (phase === 'mark' || phase === 'sweep') && !marked ? C.dusk : C.tealDk, window.EXPLAIN.parts.hot(null, o.highlight === q.id) || ((phase === 'mark' || phase === 'sweep') && marked))));
    } finally { window.EXPLAIN.parts.end(_partC3644); } });
    const captions = { live: 'Roots keep reachable objects alive.', release: 'Returning removes the helper frame and its root.', mark: 'Trace from roots; unreachable objects are collectible.', sweep: 'Reclaim unmarked objects; reachable objects remain.' };
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, 550, 480, 65, 620, 'Reference / root')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, captions[phase], o)));
    H.end(ctx);
  }
  H.register('langMemory', { draw, make });
})();
