/* Shared lang pack helpers. Load after FLAT and before the lang pieces.
   All pieces draw in a 1280x720 local view; V={ox,oy,s}, default identity.
   Common options: p=1 (build), t=0 (seconds), labels=true, highlight (id/index).
   No timers, DOM, random state, dependencies or retained drawing state. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.options = (o) => Object.assign({}, o, { p: H.unit(o && o.p), t: H.num(o && o.t), labels: o && Array.isArray(o.labels) ? o.labels : !o || o.labels !== false });
  H.begin = (ctx, V, o) => {
    o = H.options(o); V = V || {};
    ctx.save(); ctx.translate(H.num(V.ox), H.num(V.oy));
    const s = Math.max(0.01, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= H.unit(o.alpha); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return o;
  };
  H.end = (ctx) => ctx.restore();
  H.part = (o, i = 0, n = 1) => F.stagger(o.p, i, n, 0.48);
  H.pop = (ctx, x, y, p, draw) => { p=window.EXPLAIN.parts.progress(window.EXPLAIN.parts.build(p));
    p = H.unit(p); if (!p) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    const s = 0.9 + 0.1 * F.ease.back(p, 1.3);
    ctx.translate(x, y + 12 * (1 - F.ease.back(p))); ctx.scale(s, s); draw(); ctx.restore();
  };
  H.box = (ctx, x, y, w, h, color = C.teal, stroke) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 16); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[4].labels === false) return; return H.text(...args); };
  H.text = (ctx, s, x, y, o, extra = {}) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(s), x, y, window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(o.p)), Object.assign({ size: 36 }, extra))));
  };
  H.value = (ctx, s, x, y, p, extra = {}) => (p=window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(s), x, y, window.EXPLAIN.parts.progress(p), Object.assign({ size: 36, align: 'center' }, extra)))));
  H.card = (ctx, x, y, w, h, lines, p, color = C.teal, active = false) => { p=window.EXPLAIN.parts.progress(p);
    H.pop(ctx, x, y, p, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, -w / 2, -h / 2, w, h, color, active ? C.amber : null)));
      if (active) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 0, 0, Math.max(w, h) * 0.65, C.amber, 0.12)));
      (lines || []).forEach((s, i) => window.EXPLAIN.parts.part(ctx, String('lines-' + (i + 1)), 'row', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.text(ctx, String(s), 0, (i - (lines.length - 1) / 2) * 40 + 12, { size: 36, align: 'center' }))))));
    });
  };
  H.heading = (ctx, title, sub, o) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, title, 48, 62, o, { size: 44 })));
    if (sub) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, sub, 48, 110, o, { color: C.textDim })));
  };
  H.footer = (ctx, s, o) => window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s, 48, 684, o, { color: C.textDim })));
  H.call = (ctx, o, x, y, lx, ly, text, side = 'right', color = C.amber) => {
    if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx, { x, y, lx, ly, text, side, p: window.EXPLAIN.parts.progress(o.p), t: o.t, size: 36, color })));
  };
  // A diagram name uses the callout's text position and reveal timing, without its decoration.
  H.plainName = (ctx, o) => {
    const p = o.p || 0, fade = 1 - F.ease.inOut(o.out || 0);
    if (p <= 0 || fade <= 0) return;
    const pt = F.seg(p, .42, 1), align = o.side === 'left' ? 'right' : 'left';
    if (pt <= 0) return;
    F.label(ctx, o.text, o.lx, o.ly, pt, { size: o.size || 42, weight: 600, align, alpha: fade });
    if (o.nameSub && o.sub) F.label(ctx, o.sub, o.lx, o.ly + 14 + (o.subSize || 36) + 8,
      o.subP !== undefined ? o.subP : F.seg(p, .6, 1),
      { size: o.subSize || 36, weight: 400, align, color: F.C.textDim, alpha: fade });
  };
  H.nameCall = (ctx, o, x, y, lx, ly, text, side = 'right', color = C.amber) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((o.labels === false ? H.plainName : F.callout)(ctx, { x, y, lx, ly, text, side, p: window.EXPLAIN.parts.progress(o.p), t: o.t, size: 36, color })));
  };

  H.link = (ctx, points, p, color = C.blueLt, dash) => (p=window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, points, window.EXPLAIN.parts.progress(p), { color, width: 3, head: 9, smooth: false, dash }))));
  H.signal = (ctx, points, o, offset = 0) => {
    if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(o.p)) <= 0) return;
    window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly(points), F.mod(o.t * 0.45 + offset, 1.35), 0.13, C.amber, 3, window.EXPLAIN.parts.progress(o.p))));
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  H.numbers = (v, fallback = [7, 3, 5, 2, 8, 4], max = 8) => {
    if (!Array.isArray(v)) return fallback.slice();
    return v.slice(0, max).filter((n) => typeof n === 'number' && Number.isInteger(n) && Math.abs(n) <= 99);
  };
  H.sample = (trace, o, seconds = 1) => {
    const cursor = F.clamp(H.num(o.step, Math.max(0, o.t) / seconds), 0, trace.length - 1);
    const i = Math.floor(cursor);
    return { current: trace[i], next: trace[Math.min(i + 1, trace.length - 1)], i, u: F.ease.inOut(cursor - i) };
  };
  EX.langHelpers = H;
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
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  const kinds = ['array', 'list', 'stack', 'queue', 'map', 'tree', 'graph'];
  function make(kind, o = {}) {
    kind = kinds.includes(kind) ? kind : 'array';
    const defaults = kind === 'tree' ? [8, 4, 12] : kind === 'map' ? [1, 5, 2] : kind === 'graph' ? [1, 2, 3] : [4, 7, 9];
    let before = H.numbers(o.values, defaults, kind === 'tree' ? 4 : 5);
    const insert = Math.round(F.clamp(H.num(o.insert, kind === 'map' ? 9 : kind === 'graph' ? 4 : 6), -99, 99));
    if (['tree', 'map', 'graph'].includes(kind)) before = Array.from(new Set(before));
    const a = before.slice();
    let index = ['array', 'list'].includes(kind) ? Math.floor(F.clamp(H.num(o.index, 1), 0, a.length)) : a.length;
    let added = true;
    if (['tree', 'map', 'graph'].includes(kind) && a.includes(insert)) { index = a.indexOf(insert); added = false; }
    else a.splice(index, 0, insert);
    const query = H.num(o.query, insert), path = [], links = [];
    let found = -1, lookupIndex = Math.floor(F.clamp(H.num(o.lookupIndex, index), 0, Math.max(0, a.length - 1)));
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
      if (added && before.length) links.push([Math.floor(F.clamp(H.num(o.attach, before.length - 1), 0, before.length - 1)), index]);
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
    const o = H.begin(ctx, V, options), m = make(kind, o), n = m.values.length;
    const op = o.op === 'lookup' || (!o.op && o.t >= 3) ? 'lookup' : 'insert';
    const u = H.unit(o.u, op === 'insert' ? o.t / 2 : (o.t - 3) / 3), e = F.ease.inOut(u);
    const reached = op === 'lookup' ? Math.min(m.path.length, Math.floor(u * (m.path.length + 1))) : 0;
    const active = Number.isInteger(o.highlight) ? o.highlight : op === 'insert' ? m.index : reached ? m.path[reached - 1] : -1;
    const names = { array: 'Array', list: 'Linked list', stack: 'Stack', queue: 'Queue', map: 'Hash map', tree: 'Binary search tree', graph: 'Graph' };
    const descriptions = { array: 'Insert shifts a suffix; lookup reads a zero-based index.', list: 'Insert rewires links; value lookup walks from the head.', stack: 'Push at the top; peek reads the top. Last in, first out.', queue: 'Enqueue at the rear; peek reads the front. First in, first out.', map: 'Toy integer keys: h(k) = k mod 4; collisions use chains.', tree: 'Left values < node < right values; unique keys, no balancing.', graph: 'Undirected graph; breadth-first search starts at the first node.' };
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, names[m.kind], descriptions[m.kind], o)));
    const request = op === 'insert' ? 'Insert: ' + m.insert : m.kind === 'array' ? 'Lookup index: ' + m.lookupIndex : m.kind === 'stack' || m.kind === 'queue' ? 'Lookup: peek' : 'Find: ' + m.query;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "operation-request") ? H.text(ctx, request, 60, 175, o, { color: C.amber }) : undefined)));
    let positions = m.positions;
    if (!positions) positions = m.values.map((v, i) => [160 + i * (960 / Math.max(1, n - 1)), 360]);
    if (m.kind === 'stack') positions = m.values.map((v, i) => [630, 570 - i * 68]);
    if (m.kind === 'map') {
      positions = new Array(n);
      m.buckets.forEach((bucket, b) => { const _partC9936 = window.EXPLAIN.parts.begin(ctx, 'bucket-'+b, 'card', undefined); try {
        window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, 150, 220 + b * 108, 120, 76, [b], window.EXPLAIN.parts.progress(H.part(o, b, 4)), C.blue)));
        bucket.forEach((i, j) => { const _partC10053 = window.EXPLAIN.parts.begin(ctx, 'link-to-'+m.values[i], 'edge', undefined); try {
          positions[i] = [390 + j * 160, 220 + b * 108];
          const start = j ? positions[bucket[j - 1]][0] + 65 : 215;
          if (!(i === m.index && m.added && op === 'insert' && u < 0.6)) window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[start, positions[i][1]], [positions[i][0] - 65, positions[i][1]]], window.EXPLAIN.parts.progress(o.p))));
        } finally { window.EXPLAIN.parts.end(_partC10053); } });
      } finally { window.EXPLAIN.parts.end(_partC9936); } });
      window.EXPLAIN.parts.leaf(ctx, "key-value", 'label', () => (H.text(ctx, 'key / value', 950, 175, o, { color: C.textDim })));
    }
    if (m.kind === 'list') {
      // Before insertion completes, keep the old predecessor -> successor link.
      for (let i = 0; i < n - 1; i++) { const _partC10595 = window.EXPLAIN.parts.begin(ctx, 'link-'+(i+1)+'-to-'+(i+2), 'edge', undefined); try {
        if (op === 'insert' && m.added && u < 0.65 && (i === m.index || i + 1 === m.index)) continue;
        window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[positions[i][0] + 60, 360], [positions[i + 1][0] - 60, 360]], window.EXPLAIN.parts.progress(H.part(o, i + 1, n)))));
      } finally { window.EXPLAIN.parts.end(_partC10595); } }
      if (op === 'insert' && m.added && u < 0.65 && m.index > 0 && m.index < n - 1) window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[positions[m.index - 1][0] + 60, 360], [positions[m.index - 1][0] + 75, 460], [positions[m.index + 1][0] - 75, 460], [positions[m.index + 1][0] - 60, 360]], window.EXPLAIN.parts.progress(o.p))));
      window.EXPLAIN.parts.leaf(ctx, "null", 'label', () => (H.text(ctx, 'null', 1160, 460, o, { align: 'right' })));
      window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[positions[n - 1][0], 397], [positions[n - 1][0], 420]], window.EXPLAIN.parts.progress(o.p))));
    }
    m.links.forEach(([a, b], i) => { const _partC11265 = window.EXPLAIN.parts.begin(ctx, 'link-'+m.values[a]+'-to-'+m.values[b], 'edge', undefined); try {
      const involvesNew = m.added && (a === m.index || b === m.index);
      if (involvesNew && op === 'insert' && u < 0.65) return;
      const pa = positions[a], pb = positions[b], dx = pb[0] - pa[0], dy = pb[1] - pa[1], d = Math.hypot(dx, dy) || 1;
      const pts = [[pa[0] + dx / d * 42, pa[1] + dy / d * 42], [pb[0] - dx / d * 42, pb[1] - dy / d * 42]];
      if (m.kind === 'graph') { ctx.save(); ctx.globalAlpha *= window.EXPLAIN.parts.progress(H.part(o, i, m.links.length)); ctx.strokeStyle = C.blueLt; ctx.lineWidth = 3; ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, pts))); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore(); }
      else window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, pts, window.EXPLAIN.parts.progress(H.part(o, i, m.links.length)))));
      if (op === 'lookup' && reached > 1 && m.path.slice(0, reached).includes(a) && m.path.slice(0, reached).includes(b)) window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, pts, o)));
    } finally { window.EXPLAIN.parts.end(_partC11265); } });
    m.values.forEach((v, i) => { const _partC12085 = window.EXPLAIN.parts.begin(ctx, ['map','tree','graph'].includes(m.kind)?'node-'+v:'item-'+(i+1), 'node', undefined, m.kind==='map'?'bucket-'+F.mod(v,4):undefined); try {
      let [x, y] = positions[i], p = window.EXPLAIN.parts.progress(H.part(o, i, n));
      if (op === 'insert' && m.added) {
        if (i === m.index) { y -= (1 - e) * 140; p *= u; }
        else if (m.kind === 'array' && i > m.index) x -= (1 - e) * (960 / Math.max(1, n - 1));
      }
      const isVisited = op === 'lookup' && m.path.slice(0, reached).includes(i);
      window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, m.kind === 'stack' ? 250 : 120, m.kind === 'stack' ? 60 : m.kind === 'map' ? 92 : 74, m.kind === 'map' ? [v, v * 10] : [v], p, isVisited ? C.blue : C.tealDk, active === i)));
      if (m.kind === 'array') window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.value(ctx, i, positions[i][0], 440, window.EXPLAIN.parts.progress(H.part(o, i, n)), { color: C.textDim })));
    } finally { window.EXPLAIN.parts.end(_partC12085); } });
    const target = positions[Math.max(0, active)] || [640, 360];
    const result = op === 'insert' ? (m.added ? 'Insert ' + m.insert : 'Key already present') : reached < m.path.length || u < 1 ? 'Lookup in progress' : m.found < 0 ? 'Not found' : 'Found ' + m.values[m.found];
    if (m.kind === 'stack') window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, positions[n - 1][0] + 125, positions[n - 1][1], 850, 230, 'top / peek')));
    else if (m.kind === 'queue') { window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, positions[0][0], 320, 65, 220, 'front / peek'))); window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, positions[n - 1][0], 320, 1200, 220, 'rear / enqueue', 'left'))); }
    else window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, target[0], target[1] + 40, 70, 620, op === 'lookup' && m.kind === 'array' ? 'Read index ' + m.lookupIndex : result)));
    if (m.kind === 'stack' || m.kind === 'queue') window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, result, 48, 620, o)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Schematic; amber marks the active item. Spacing is illustrative.', o)));
    H.end(ctx);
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
    H.pop(ctx, rect.x, zeroY, window.EXPLAIN.parts.progress(o.p), () => { ctx.strokeStyle = C.blueLt; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(rect.w, 0); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); });
    a.items.forEach((item, i) => { const _partC17944 = window.EXPLAIN.parts.begin(ctx, 'bar-'+item.id, 'bar', undefined); try {
      const j = b.items.findIndex((q) => q.id === item.id), x = rect.x + (F.lerp(i, j, s.u) + 0.5) * pitch;
      const travel = i === j ? 0 : Math.sin(s.u * Math.PI) * 28 * (i < j ? -1 : 1);
      const h = Math.max(3, Math.abs(item.value) / max * (extent - 22)), top = item.value < 0 ? zeroY : zeroY - h;
      const active = a.active.includes(item.id) || window.EXPLAIN.parts.hot(null, o.highlight === item.id);
      H.pop(ctx, x, top + travel, window.EXPLAIN.parts.progress(H.part(o, i, n)), () => {
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, -w / 2, 0, w, h, item.id === a.pivot ? C.coral : active ? C.blue : C.teal, active ? C.amber : null)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.text(ctx, String(item.value), 0, item.value < 0 ? h + 40 : -12, { size: 36, align: 'center' })));
      });
    } finally { window.EXPLAIN.parts.end(_partC17944); } });
    return s;
  }
  const titles = { bubble: 'Bubble sort', merge: 'Merge sort', quick: 'Quicksort' };
  function draw(kind, ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), trace = make(kind, o.values), s = H.sample(trace, o, 0.9);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, titles[kind], 'Input: ' + H.numbers(o.values).join(', ') + '. Steps are not CPU time.', o)));
    bars(ctx, trace, o, { x: 100, y: 210, w: 1080, h: 240 });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s.current.action, 60, 527, o, { color: C.amber })));
    if (kind === 'merge') {
      window.EXPLAIN.parts.leaf(ctx, "buffer", 'label', () => (H.text(ctx, 'Buffer', 60, 605, o)));
      s.current.buffer.forEach((q, i) => window.EXPLAIN.parts.part(ctx, 'buffer-item-'+q.id, 'card', () => (window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, 275 + i * 125, 590, 92, 60, [q.value], window.EXPLAIN.parts.progress(o.p), C.blue))))));
    } else {
      const idx = Math.max(0, s.current.items.findIndex((q) => q.id === s.current.active[0]));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, 100 + (idx + 0.5) * 1080 / Math.max(1, s.current.items.length), 465, 60, 610, kind === 'quick' ? 'Coral: last-element pivot' : 'Compare, then swap if needed')));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, kind === 'merge' ? 'Simplified: merge into a buffer, then commit the whole range.' : 'Ascending order; bar identity stays fixed, including duplicate values.', o)));
    H.end(ctx);
  }
  function drawComparison(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Three sorts, the same input', 'Equal trace index, not a timing benchmark. Inspect one sort for details.', o)));
    ['bubble', 'merge', 'quick'].forEach((kind, i) => { const _partC20097 = window.EXPLAIN.parts.begin(ctx, kind, 'group', undefined); try {
      const trace = make(kind, o.values), y = 165 + i * 152;
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, titles[kind], 48, y + 55, o)));
      bars(ctx, trace, o, { x: 335, y, w: 860, h: 108 });
    } finally { window.EXPLAIN.parts.end(_partC20097); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, 'Amber: comparison or move. Coral: quicksort pivot. No runtime measured.', o)));
    H.end(ctx);
  }
  EXPLAIN.langSorting = { make, draw, bars, drawComparison };
})();
