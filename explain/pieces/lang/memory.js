/* EXPLAIN.langMemory.draw(ctx,V,{p,t,labels,highlight,phase,objects,roots,transientRoots})
   phase:'live'|'release'|'mark'|'sweep'; otherwise t: 0..2 live,2..3 release,
   3..5 mark,>=5 sweep. Four-object illustrative tracing collector, no compaction.
   .make({objects:[{id,refs:[id]}],roots:[id],transientRoots:[id]}) returns reachability.
   Up to four unique short IDs. highlight is object ID. Stack/heap are schematic;
   object placement is a language/runtime choice, not a universal physical map. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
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
    const o = K.state(options), m = make(o), phase = ['live', 'release', 'mark', 'sweep'].includes(o.phase) ? o.phase : o.t < 2 ? 'live' : o.t < 3 ? 'release' : o.t < 5 ? 'mark' : 'sweep';
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Memory: stack, heap and references', 'Schematic tracing collector; stack frames hold roots into the heap.', o)));
    P.fragment(ctx, "stack", 'card', null, () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Call stack',x:70,y:190,p:P.progress(o.p),shadow:true}))));
    P.fragment(ctx, "heap", 'card', null, () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Heap',x:725,y:190,p:P.progress(o.p),shadow:true}))));
    P.fragment(ctx, "stack", 'card', null, () => (H.pop(ctx, 55, 225, P.progress(o.p), () => P.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 350, 335, C.ink, C.tealDk))))));
    P.fragment(ctx, "heap", 'card', null, () => (H.pop(ctx, 680, 225, P.progress(o.p), () => P.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 535, 335, C.ink, C.tealDk))))));
    const pos = [[790, 310], [1090, 310], [790, 475], [1090, 475]], point = (id) => pos[m.objects.findIndex((q) => q.id === id)];
    P.link(ctx, 'main-frame', 'card', 'stack', () => (H.card(ctx, 230, 480, 290, 100, ['main frame'], K.progress(o.p,{n:4,spread:.48}), C.blue)));
    if (phase === 'live') P.link(ctx, 'helper-frame', 'card', 'stack', () => (H.card(ctx, 230, 310, 290, 100, ['helper frame'], K.progress(o.p,{i:1,n:4,spread:.48}), C.tealDk)));
    else P.link(ctx, 'returned', 'label', 'stack', () => ((H.annotationEnabled(o, "return-status") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'helper returned',x:75,y:315,p:P.progress(o.p),shadow:true, color: C.textDim })) : undefined)));
    const isFree = (id) => phase === 'sweep' && !m.marked.includes(id);
    m.objects.forEach((q, i) => {
      if (isFree(q.id)) return;
      q.refs.forEach((id) => { const _partC3042 = P.begin(ctx, 'reference-'+q.id+'-to-'+id, 'edge', undefined, 'heap'); try {
        if (isFree(id)) return;
        const a = pos[i], b = point(id), dir = b[0] >= a[0] ? 1 : -1, y = a[1] + dir * 18;
        P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[a[0] + dir * 62, y], [b[0] - dir * 62, b[1] + dir * 18]], K.progress(o.p,{i,n:4,spread:.48}), C.blueLt)));
      } finally { P.end(_partC3042); } });
    });
    m.roots.forEach((id) => { const _partC3327 = P.begin(ctx, 'root-'+id, 'edge', undefined); try { const b = point(id); P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[378, 480], [540, 480], [610, b[1]], [b[0] - 65, b[1]]], P.progress(o.p), C.amber))); } finally { P.end(_partC3327); } });
    if (phase === 'live') m.transientRoots.forEach((id) => { const _partC3499 = P.begin(ctx, 'transient-root-'+id, 'edge', undefined); try { const b = point(id); P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[378, 310], [510, 310], [610, b[1]], [b[0] - 65, b[1]]], P.progress(o.p), C.amber))); } finally { P.end(_partC3499); } });
    m.objects.forEach((q, i) => { const _partC3644 = P.begin(ctx, 'object-'+q.id, 'node', undefined, 'heap'); try {
      const p = K.progress(o.p,{i,n:4,spread:.48}), [x, y] = pos[i], marked = m.marked.includes(q.id);
      if (isFree(q.id)) P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, 128, 90, ['free'], p, C.navy)));
      else P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, 128, 90, [q.id], p, (phase === 'mark' || phase === 'sweep') && !marked ? C.dusk : C.tealDk, P.hot(null, o.highlight === q.id) || ((phase === 'mark' || phase === 'sweep') && marked))));
    } finally { P.end(_partC3644); } });
    const captions = { live: 'Roots keep reachable objects alive.', release: 'Returning removes the helper frame and its root.', mark: 'Trace from roots; unreachable objects are collectible.', sweep: 'Reclaim unmarked objects; reachable objects remain.' };
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:550,y:480,lx:65,ly:620,text:'Reference / root',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, captions[phase], o)));
    });
  }
  K.register('langMemory',{ draw, make });
})();
