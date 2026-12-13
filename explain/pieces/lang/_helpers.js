/* Shared lang pack helpers. Load after FLAT and before the lang pieces.
   All pieces draw in a 1280x720 local view; V={ox,oy,s}, default identity.
   Common options: p=1 (build), t=0 (seconds), labels=true, highlight (id/index).
   No timers, DOM, random state, dependencies or retained drawing state. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C;
  const H = {};
  // Shared option data; all behavior belongs to EXPLAIN.kit.
  H.captionPart={id:'caption',kind:'label',mode:"leaf"};

  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: ancestor label selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

// not in EXPLAIN.kit: local-coordinate rise and scale use different back parameters from opacity and native build recovery.
  H.pop = (ctx, x, y, p, draw) => { p=P.progress(P.build(p));
    p = K.number(p,{fallback:1,min:0,max:1}); if (!p) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    const s = 0.9 + 0.1 * F.ease.back(p, 1.3);
    ctx.translate(x, y + 12 * (1 - F.ease.back(p))); ctx.scale(s, s); draw(); ctx.restore();
  };
  // not in EXPLAIN.kit: surface and outline have distinct ownership; fillStyle precedes path construction.
  H.box = (ctx, x, y, w, h, color = C.teal, stroke) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 16); P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
  };
  // labels:false hides annotation; values, axes and diagram names are content.

// not in EXPLAIN.kit: progress resolves before and after entering caption ownership.
  H.value = (ctx, s, x, y, p, extra = {}) => (p=P.progress(p), P.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:String(s),x,y,p:P.progress(p),shadow:true,...Object.assign({ size: 36, align: 'center' }, extra)}))));
  // not in EXPLAIN.kit: authored local card rows, active glow and separately owned box.
  H.card = (ctx, x, y, w, h, lines, p, color = C.teal, active = false) => { p=P.progress(p);
    H.pop(ctx, x, y, p, () => {
      P.leaf(ctx, "box", 'card', () => (H.box(ctx, -w / 2, -h / 2, w, h, color, active ? C.amber : null)));
      if (active) P.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 0, 0, Math.max(w, h) * 0.65, C.amber, 0.12)));
      (lines || []).forEach((s, i) => P.part(ctx, String('lines-' + (i + 1)), 'row', () => (P.leaf(ctx, "caption", 'label', () => (F.text(ctx, String(s), 0, (i - (lines.length - 1) / 2) * 40 + 12, { size: 36, align: 'center' }))))));
    });
  };
  // not in EXPLAIN.kit: two captions have nested legacy ownership and independent annotation gates.
  H.heading = (ctx, title, sub, o) => {
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(title),x:48,y:62,p:P.progress(o.p),shadow:true, size: 44 ,role:'annotation',labels:o.labels!==false}))));
    if (sub) P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(sub),x:48,y:110,p:P.progress(o.p),shadow:true, color: C.textDim ,role:'annotation',labels:o.labels!==false}))));
  };
  // not in EXPLAIN.kit: legacy footer has nested ownership outside its annotation gate.
  H.footer = (ctx, s, o) => P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(s),x:48,y:684,p:P.progress(o.p),shadow:true, color: C.textDim ,role:'annotation',labels:o.labels!==false}))));
  
  // A diagram name uses the callout's text position and reveal timing, without its decoration.

// not in EXPLAIN.kit: FLAT arrow has legacy trim, head and dash geometry not reproduced by kit.path.
  H.link = (ctx, points, p, color = C.blueLt, dash) => (p=P.progress(p), P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, points, P.progress(p), { color, width: 3, head: 9, smooth: false, dash }))));
  // not in EXPLAIN.kit: pack-specific seekable signal timing and native build recovery.
  H.signal = (ctx, points, o, offset = 0) => {
    if (P.build(P.progress(o.p)) <= 0) return;
    P.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly(points), F.mod(o.t * 0.45 + offset, 1.35), 0.13, C.amber, 3, P.progress(o.p))));
  };
  
  // not in EXPLAIN.kit: integer-array model validation.
  H.numbers = (v, fallback = [7, 3, 5, 2, 8, 4], max = 8) => {
    if (!Array.isArray(v)) return fallback.slice();
    return v.slice(0, max).filter((n) => typeof n === 'number' && Number.isInteger(n) && Math.abs(n) <= 99);
  };
  // not in EXPLAIN.kit: trace interpolation uses pack-specific event duration.
  H.sample = (trace, o, seconds = 1) => {
    const cursor = F.clamp(K.number(o.step,{fallback:Math.max(0, o.t) / seconds}), 0, trace.length - 1);
    const i = Math.floor(cursor);
    return { current: trace[i], next: trace[Math.min(i + 1, trace.length - 1)], i, u: F.ease.inOut(cursor - i) };
  };
  EXPLAIN.langHelpers = H;
})();

/* Shared implementation for seven individually registered pieces.
   Internal API EXPLAIN.langStructures.make(kind,o), .draw(kind,ctx,V,o).
   Common: p,t,labels,highlight:index, op:'insert'|'lookup', u:0..1 override.
   Default timeline: insert during t=0..2, hold to 3, lookup t=3..6.
   values: up to 5 integers (tree: 4); insert: integer; index: insertion index;
   query: sought value; lookupIndex: array index. Stack/queue lookup is peek.
   graph: values are node IDs, edges are undirected index pairs; insertion
   appends a node joined to attach (default last old node), then BFS from 0.
   Hash map: integer keys, value=key*10, 4 buckets, separate chaining.
   Every draw recomputes from immutable input; no mutation persists. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts;
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  const kinds = ['array', 'list', 'stack', 'queue', 'map', 'tree', 'graph'];
  function make(kind, o = {}) {
    kind = kinds.includes(kind) ? kind : 'array';
    const defaults = kind === 'tree' ? [8, 4, 12] : kind === 'map' ? [1, 5, 2] : kind === 'graph' ? [1, 2, 3] : [4, 7, 9];
    let before = H.numbers(o.values, defaults, kind === 'tree' ? 4 : 5);
    const insert = Math.round(F.clamp(K.number(o.insert,{fallback:kind === 'map' ? 9 : kind === 'graph' ? 4 : 6}), -99, 99));
    if (['tree', 'map', 'graph'].includes(kind)) before = Array.from(new Set(before));
    const a = before.slice();
    let index = ['array', 'list'].includes(kind) ? Math.floor(F.clamp(K.number(o.index,{fallback:1}), 0, a.length)) : a.length;
    let added = true;
    if (['tree', 'map', 'graph'].includes(kind) && a.includes(insert)) { index = a.indexOf(insert); added = false; }
    else a.splice(index, 0, insert);
    const query = K.number(o.query,{fallback:insert}), path = [], links = [];
    let found = -1, lookupIndex = Math.floor(F.clamp(K.number(o.lookupIndex,{fallback:index}), 0, Math.max(0, a.length - 1)));
    let buckets, positions;
    if (kind === 'array') { path.push(lookupIndex); found = lookupIndex; }
    if (kind === 'list') { for (let i = 0; i < a.length; i++) { path.push(i); if (a[i] === query) { found = i; break; } } }
    if (kind === 'stack' || kind === 'queue') { found = kind === 'stack' ? a.length - 1 : 0; path.push(found); }
    if (kind === 'map') {
      const hash = (k) => F.mod(Math.trunc(k), 4); buckets = [[], [], [], []];
      a.forEach((v, i) => buckets[hash(v)].push(i));
      for (const i of buckets[hash(query)]) { path.push(i); if (a[i] === query) { found = i; break; } }
    }
    if (kind === 'tree') {
      const children = a.map(() => [-1, -1]);
      for (let i = 1; i < a.length; i++) {
        let at = 0;
        while (true) { const side = a[i] < a[at] ? 0 : 1; if (children[at][side] < 0) { children[at][side] = i; links.push([at, i]); break; } at = children[at][side]; }
      }
      let at = a.length ? 0 : -1;
      while (at >= 0) { path.push(at); if (a[at] === query) { found = at; break; } at = children[at][query < a[at] ? 0 : 1]; }
      positions = new Array(a.length); let order = 0;
      function walk(i, depth) { if (i < 0) return; walk(children[i][0], depth + 1); positions[i] = [240 + order++ * (800 / Math.max(1, a.length - 1)), 240 + depth * 90]; walk(children[i][1], depth + 1); }
      if (a.length) walk(0, 0);
    }
    if (kind === 'graph') {
      const input = Array.isArray(o.edges) ? o.edges : [[0, 1], [0, 2], [1, 2]];
      input.forEach((e) => { if (Array.isArray(e) && e.length === 2 && e.every((i) => Number.isInteger(i) && i >= 0 && i < before.length) && e[0] !== e[1] && !links.some((l) => l.includes(e[0]) && l.includes(e[1]))) links.push(e.slice()); });
      if (added && before.length) links.push([Math.floor(F.clamp(K.number(o.attach,{fallback:before.length - 1}), 0, before.length - 1)), index]);
      const queue = a.length ? [0] : [], seen = new Set(queue);
      while (queue.length) {
        const u = queue.shift(); path.push(u); if (a[u] === query) { found = u; break; }
        links.forEach(([x, y]) => { const v = x === u ? y : y === u ? x : -1; if (v >= 0 && !seen.has(v)) { seen.add(v); queue.push(v); } });
      }
      positions = a.map((v, i) => [640 + 365 * Math.cos(-Math.PI / 2 + i * F.TAU / a.length), 390 + 170 * Math.sin(-Math.PI / 2 + i * F.TAU / a.length)]);
    }
    return { kind, before, values: a, insert, index, added, query, lookupIndex, path, found, links, buckets, positions };
  }
  function draw(kind, ctx, V, options = {}) {
    const o = K.state(options), m = make(kind, o), n = m.values.length;
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    const op = o.op === 'lookup' || (!o.op && o.t >= 3) ? 'lookup' : 'insert';
    const u = K.number(o.u,{fallback:op === 'insert' ? o.t / 2 : (o.t - 3) / 3,min:0,max:1}), e = F.ease.inOut(u);
    const reached = op === 'lookup' ? Math.min(m.path.length, Math.floor(u * (m.path.length + 1))) : 0;
    const active = Number.isInteger(o.highlight) ? o.highlight : op === 'insert' ? m.index : reached ? m.path[reached - 1] : -1;
    const names = { array: 'Array', list: 'Linked list', stack: 'Stack', queue: 'Queue', map: 'Hash map', tree: 'Binary search tree', graph: 'Graph' };
    const descriptions = { array: 'Insert shifts a suffix; lookup reads a zero-based index.', list: 'Insert rewires links; value lookup walks from the head.', stack: 'Push at the top; peek reads the top. Last in, first out.', queue: 'Enqueue at the rear; peek reads the front. First in, first out.', map: 'Toy integer keys: h(k) = k mod 4; collisions use chains.', tree: 'Left values < node < right values; unique keys, no balancing.', graph: 'Undirected graph; breadth-first search starts at the first node.' };
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, names[m.kind], descriptions[m.kind], o)));
    const request = op === 'insert' ? 'Insert: ' + m.insert : m.kind === 'array' ? 'Lookup index: ' + m.lookupIndex : m.kind === 'stack' || m.kind === 'queue' ? 'Lookup: peek' : 'Find: ' + m.query;
    P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "operation-request") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(request),x:60,y:175,p:P.progress(o.p),shadow:true, color: C.amber })) : undefined)));
    let positions = m.positions;
    if (!positions) positions = m.values.map((v, i) => [160 + i * (960 / Math.max(1, n - 1)), 360]);
    if (m.kind === 'stack') positions = m.values.map((v, i) => [630, 570 - i * 68]);
    if (m.kind === 'map') {
      positions = new Array(n);
      m.buckets.forEach((bucket, b) => { const _partC9936 = P.begin(ctx, 'bucket-'+b, 'card', undefined); try {
        P.leaf(ctx, "card", 'card', () => (H.card(ctx, 150, 220 + b * 108, 120, 76, [b], K.progress(o.p,{i:b,n:4,spread:.48}), C.blue)));
        bucket.forEach((i, j) => { const _partC10053 = P.begin(ctx, 'link-to-'+m.values[i], 'edge', undefined); try {
          positions[i] = [390 + j * 160, 220 + b * 108];
          const start = j ? positions[bucket[j - 1]][0] + 65 : 215;
          if (!(i === m.index && m.added && op === 'insert' && u < 0.6)) P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[start, positions[i][1]], [positions[i][0] - 65, positions[i][1]]], P.progress(o.p))));
        } finally { P.end(_partC10053); } });
      } finally { P.end(_partC9936); } });
      P.leaf(ctx, "key-value", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'key / value',x:950,y:175,p:P.progress(o.p),shadow:true, color: C.textDim }))));
    }
    if (m.kind === 'list') {
      // Before insertion completes, keep the old predecessor -> successor link.
      for (let i = 0; i < n - 1; i++) { const _partC10595 = P.begin(ctx, 'link-'+(i+1)+'-to-'+(i+2), 'edge', undefined); try {
        if (op === 'insert' && m.added && u < 0.65 && (i === m.index || i + 1 === m.index)) continue;
        P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[positions[i][0] + 60, 360], [positions[i + 1][0] - 60, 360]], K.progress(o.p,{i:i + 1,n,spread:.48}))));
      } finally { P.end(_partC10595); } }
      if (op === 'insert' && m.added && u < 0.65 && m.index > 0 && m.index < n - 1) P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[positions[m.index - 1][0] + 60, 360], [positions[m.index - 1][0] + 75, 460], [positions[m.index + 1][0] - 75, 460], [positions[m.index + 1][0] - 60, 360]], P.progress(o.p))));
      P.leaf(ctx, "null", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'null',x:1160,y:460,p:P.progress(o.p),shadow:true, align: 'right' }))));
      P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[positions[n - 1][0], 397], [positions[n - 1][0], 420]], P.progress(o.p))));
    }
    m.links.forEach(([a, b], i) => { const _partC11265 = P.begin(ctx, 'link-'+m.values[a]+'-to-'+m.values[b], 'edge', undefined); try {
      const involvesNew = m.added && (a === m.index || b === m.index);
      if (involvesNew && op === 'insert' && u < 0.65) return;
      const pa = positions[a], pb = positions[b], dx = pb[0] - pa[0], dy = pb[1] - pa[1], d = Math.hypot(dx, dy) || 1;
      const pts = [[pa[0] + dx / d * 42, pa[1] + dy / d * 42], [pb[0] - dx / d * 42, pb[1] - dy / d * 42]];
      if (m.kind === 'graph') { ctx.save(); ctx.globalAlpha *= K.progress(o.p,{i,n:m.links.length,spread:.48}); ctx.strokeStyle = C.blueLt; ctx.lineWidth = 3; ctx.beginPath(); P.leaf(ctx, "line", 'edge', () => (F.line(ctx, pts))); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore(); }
      else P.leaf(ctx, "link", 'edge', () => (H.link(ctx, pts, K.progress(o.p,{i,n:m.links.length,spread:.48}))));
      if (op === 'lookup' && reached > 1 && m.path.slice(0, reached).includes(a) && m.path.slice(0, reached).includes(b)) P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, pts, o)));
    } finally { P.end(_partC11265); } });
    m.values.forEach((v, i) => { const _partC12085 = P.begin(ctx, ['map','tree','graph'].includes(m.kind)?'node-'+v:'item-'+(i+1), 'node', undefined, m.kind==='map'?'bucket-'+F.mod(v,4):undefined); try {
      let [x, y] = positions[i], p = K.progress(o.p,{i,n,spread:.48});
      if (op === 'insert' && m.added) {
        if (i === m.index) { y -= (1 - e) * 140; p *= u; }
        else if (m.kind === 'array' && i > m.index) x -= (1 - e) * (960 / Math.max(1, n - 1));
      }
      const isVisited = op === 'lookup' && m.path.slice(0, reached).includes(i);
      P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, m.kind === 'stack' ? 250 : 120, m.kind === 'stack' ? 60 : m.kind === 'map' ? 92 : 74, m.kind === 'map' ? [v, v * 10] : [v], p, isVisited ? C.blue : C.tealDk, active === i)));
      if (m.kind === 'array') P.leaf(ctx, "caption", 'label', () => (H.value(ctx, i, positions[i][0], 440, K.progress(o.p,{i,n,spread:.48}), { color: C.textDim })));
    } finally { P.end(_partC12085); } });
    const target = positions[Math.max(0, active)] || [640, 360];
    const result = op === 'insert' ? (m.added ? 'Insert ' + m.insert : 'Key already present') : reached < m.path.length || u < 1 ? 'Lookup in progress' : m.found < 0 ? 'Not found' : 'Found ' + m.values[m.found];
    if (m.kind === 'stack') P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:positions[n - 1][0] + 125,y:positions[n - 1][1],lx:850,ly:230,text:'top / peek',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
    else if (m.kind === 'queue') { P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:positions[0][0],y:320,lx:65,ly:220,text:'front / peek',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false})))); P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:positions[n - 1][0],y:320,lx:1200,ly:220,text:'rear / enqueue',side:'left',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false})))); }
    else P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:target[0],y:target[1] + 40,lx:70,ly:620,text:op === 'lookup' && m.kind === 'array' ? 'Read index ' + m.lookupIndex : result,color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
    if (m.kind === 'stack' || m.kind === 'queue') P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(result),x:48,y:620,p:P.progress(o.p),shadow:true,role:'annotation',labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Schematic; amber marks the active item. Spacing is illustrative.', o)));
    });
  }
  EXPLAIN.langStructures = { make, draw, kinds };
})();

/* Shared sorting traces: actual bubble sort, top-down merge sort (buffered),
   and Lomuto quicksort (last-element pivot). Immutable snapshots, stable IDs.
   make(kind,values) => trace; draw(kind,ctx,V,{p,t,labels,highlight,values,step}).
   values: 0..8 integers in [-99,99]; step is fractional trace
   index, otherwise t/0.9. Motion interpolates item positions, never bar values.
   Merge shows a separate output buffer, committed as one group (simplified).
   drawComparison uses identical input and an identical OPERATION index, not
   measured execution time. No speed claim is implied by visual duration. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts;
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function make(kind, values) {
    const a = H.numbers(values).map((value, id) => ({ id, value })), trace = [];
    const record = (action, active = [], extra = {}) => trace.push(Object.assign({ action, active: active.slice(), items: a.map((q) => ({ ...q })), buffer: [], range: [0, a.length - 1] }, extra));
    const swap = (i, j) => { const q = a[i]; a[i] = a[j]; a[j] = q; };
    record('Start');
    if (kind === 'bubble') {
      for (let end = a.length - 1; end > 0; end--) {
        let changed = false;
        for (let j = 0; j < end; j++) {
          record('Compare neighbors', [a[j].id, a[j + 1].id], { range: [0, end] });
          if (a[j].value > a[j + 1].value) { swap(j, j + 1); changed = true; record('Swap neighbors', [a[j].id, a[j + 1].id], { range: [0, end] }); }
        }
        record('Largest reaches end', [a[end].id], { range: [0, end] });
        if (!changed) break;
      }
    } else if (kind === 'merge') {
      function sort(lo, hi) {
        if (hi <= lo) return;
        const mid = Math.floor((lo + hi) / 2);
        record('Split range', [], { range: [lo, hi], mid });
        sort(lo, mid); sort(mid + 1, hi);
        const left = a.slice(lo, mid + 1), right = a.slice(mid + 1, hi + 1), buffer = [];
        let i = 0, j = 0;
        while (i < left.length || j < right.length) {
          const heads = [left[i], right[j]].filter(Boolean).map((q) => q.id);
          record(heads.length === 2 ? 'Compare run heads' : 'Take remaining run', heads, { range: [lo, hi], mid, buffer: buffer.slice() });
          const q = j >= right.length || (i < left.length && left[i].value <= right[j].value) ? left[i++] : right[j++];
          buffer.push(q); record('Copy to output buffer', [q.id], { range: [lo, hi], mid, buffer: buffer.slice() });
        }
        a.splice(lo, buffer.length, ...buffer);
        record('Commit merged range', buffer.map((q) => q.id), { range: [lo, hi] });
      }
      sort(0, a.length - 1);
    } else {
      function sort(lo, hi) {
        if (lo >= hi) return;
        const pivot = a[hi], range = [lo, hi]; let i = lo;
        record('Choose last pivot', [pivot.id], { pivot: pivot.id, range });
        for (let j = lo; j < hi; j++) {
          record('Compare with pivot', [a[j].id, pivot.id], { pivot: pivot.id, range, boundary: i });
          if (a[j].value <= pivot.value) {
            if (i !== j) { const ids = [a[i].id, a[j].id]; swap(i, j); record('Move into <= partition', ids, { pivot: pivot.id, range, boundary: i + 1 }); }
            i++;
          }
        }
        swap(i, hi); record('Pivot in final position', [pivot.id], { pivot: pivot.id, range, boundary: i });
        sort(lo, i - 1); sort(i + 1, hi);
      }
      sort(0, a.length - 1);
    }
    record('Sorted'); return trace;
  }
  function bars(ctx, trace, o, rect) {
    const s = H.sample(trace, o, 0.9), a = s.current, b = s.next;
    const n = a.items.length, pitch = rect.w / Math.max(1, n), w = Math.min(94, pitch - 16);
    const magnitudes = a.items.map((q) => Math.abs(q.value)), max = Math.max(1, ...magnitudes);
    const negative = a.items.some((q) => q.value < 0), zeroY = negative ? rect.y + rect.h / 2 : rect.y + rect.h;
    const extent = negative ? rect.h / 2 : rect.h;
    H.pop(ctx, rect.x, zeroY, P.progress(o.p), () => { ctx.strokeStyle = C.blueLt; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(rect.w, 0); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); });
    a.items.forEach((item, i) => { const _partC17944 = P.begin(ctx, 'bar-'+item.id, 'bar', undefined); try {
      const j = b.items.findIndex((q) => q.id === item.id), x = rect.x + (F.lerp(i, j, s.u) + 0.5) * pitch;
      const travel = i === j ? 0 : Math.sin(s.u * Math.PI) * 28 * (i < j ? -1 : 1);
      const h = Math.max(3, Math.abs(item.value) / max * (extent - 22)), top = item.value < 0 ? zeroY : zeroY - h;
      const active = a.active.includes(item.id) || P.hot(null, o.highlight === item.id);
      H.pop(ctx, x, top + travel, K.progress(o.p,{i,n,spread:.48}), () => {
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, -w / 2, 0, w, h, item.id === a.pivot ? C.coral : active ? C.blue : C.teal, active ? C.amber : null)));
        P.leaf(ctx, "caption", 'label', () => (F.text(ctx, String(item.value), 0, item.value < 0 ? h + 40 : -12, { size: 36, align: 'center' })));
      });
    } finally { P.end(_partC17944); } });
    return s;
  }
  const titles = { bubble: 'Bubble sort', merge: 'Merge sort', quick: 'Quicksort' };
  function draw(kind, ctx, V, options = {}) {
    const o = K.state(options), trace = make(kind, o.values), s = H.sample(trace, o, 0.9);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, titles[kind], 'Input: ' + H.numbers(o.values).join(', ') + '. Steps are not CPU time.', o)));
    bars(ctx, trace, o, { x: 100, y: 210, w: 1080, h: 240 });
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(s.current.action),x:60,y:527,p:P.progress(o.p),shadow:true, color: C.amber ,role:'annotation',labels:o.labels!==false}))));
    if (kind === 'merge') {
      P.leaf(ctx, "buffer", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Buffer',x:60,y:605,p:P.progress(o.p),shadow:true}))));
      s.current.buffer.forEach((q, i) => P.part(ctx, 'buffer-item-'+q.id, 'card', () => (P.leaf(ctx, "card", 'card', () => (H.card(ctx, 275 + i * 125, 590, 92, 60, [q.value], P.progress(o.p), C.blue))))));
    } else {
      const idx = Math.max(0, s.current.items.findIndex((q) => q.id === s.current.active[0]));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:100 + (idx + 0.5) * 1080 / Math.max(1, s.current.items.length),y:465,lx:60,ly:610,text:kind === 'quick' ? 'Coral: last-element pivot' : 'Compare, then swap if needed',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
    }
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, kind === 'merge' ? 'Simplified: merge into a buffer, then commit the whole range.' : 'Ascending order; bar identity stays fixed, including duplicate values.', o)));
    });
  }
  function drawComparison(ctx, V, options = {}) {
    const o = K.state(options);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Three sorts, the same input', 'Equal trace index, not a timing benchmark. Inspect one sort for details.', o)));
    ['bubble', 'merge', 'quick'].forEach((kind, i) => { const _partC20097 = P.begin(ctx, kind, 'group', undefined); try {
      const trace = make(kind, o.values), y = 165 + i * 152;
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(titles[kind]),x:48,y:y + 55,p:P.progress(o.p),shadow:true}))));
      bars(ctx, trace, o, { x: 335, y, w: 860, h: 108 });
    } finally { P.end(_partC20097); } });
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Amber: comparison or move. Coral: quicksort pivot. No runtime measured.', o)));
    });
  }
  EXPLAIN.langSorting = { make, draw, bars, drawComparison };
})();
