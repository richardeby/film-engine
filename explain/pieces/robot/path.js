/* EXPLAIN.robotPath.make({grid,start:[x,y],goal:[x,y]}) -> {grid,start,goal,states,path,cost,status}.
   grid: rectangular 0/1 rows (0 free, 1 blocked), at most 40x40. Invalid input -> status:'invalid'.
   A*: four neighbours, unit edge costs, Manhattan h, ties by h then insertion order.
   Snapshots AFTER each expansion; states[0] is the initial frontier. Goal is popped before success.
   draw(ctx,V,{p,t,labels,alpha,model,step,highlight:'open'|'closed'|'path'})
   step defaults to floor(t*3), clamps and holds; model defaults to example(). No diagonal/smoothing. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  function make(o = {}) {
    const invalid = { status: 'invalid', grid: [], start: [], goal: [], states: [], path: [], cost: null };
    const src = o.grid;
    if (!Array.isArray(src) || !src.length || src.length > 40 || !Array.isArray(src[0]) || !src[0].length || src[0].length > 40) return invalid;
    const width = src[0].length, height = src.length;
    if (!src.every(row => Array.isArray(row) && row.length === width && row.every(v => v === 0 || v === 1))) return invalid;
    const valid = p => Array.isArray(p) && p.length === 2 && p.every(Number.isInteger) && p[0] >= 0 && p[1] >= 0 && p[0] < width && p[1] < height && src[p[1]][p[0]] === 0;
    if (!valid(o.start) || !valid(o.goal)) return invalid;
    const grid = src.map(r => r.slice()), start = o.start.slice(), goal = o.goal.slice(), key = p => p[1] * width + p[0], xy = k => [k % width, Math.floor(k / width)];
    const heuristic = k => { const p = xy(k); return Math.abs(p[0] - goal[0]) + Math.abs(p[1] - goal[1]); };
    const g = new Map([[key(start), 0]]), parent = new Map(), open = new Set([key(start)]), closed = new Set(), order = new Map([[key(start), 0]]);
    const states = [], path = []; let serial = 1, current = null, status = 'searching';
    const snapshot = () => states.push({ open: [...open].map(xy), closed: [...closed].map(xy), current: current === null ? null : xy(current),
      scores: [...g].map(([k, cost]) => ({ cell: xy(k), g: cost, h: heuristic(k), f: cost + heuristic(k) })), path: path.map(p => p.slice()), status });
    snapshot();
    while (open.size) {
      current = [...open].sort((a, b) => (g.get(a) + heuristic(a)) - (g.get(b) + heuristic(b)) || heuristic(a) - heuristic(b) || order.get(a) - order.get(b))[0];
      open.delete(current); closed.add(current);
      if (current === key(goal)) {
        for (let k = current; k !== undefined; k = parent.get(k)) path.push(xy(k));
        path.reverse(); status = 'found'; snapshot(); break;
      }
      const [x, y] = xy(current);
      for (const p of [[x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]]) {
        if (!valid(p)) continue;
        const k = key(p), score = g.get(current) + 1;
        if (closed.has(k) || (g.has(k) && score >= g.get(k))) continue;
        parent.set(k, current); g.set(k, score);
        if (!open.has(k)) { order.set(k, serial++); open.add(k); }
      }
      if (!open.size) status = 'unreachable';
      snapshot();
    }
    return { grid, start, goal, states, path, cost: path.length ? path.length - 1 : null, status };
  }
  function example() {
    const grid = Array.from({ length: 7 }, () => Array(11).fill(0));
    for (let y = 0; y < 6; y++) grid[y][4] = 1;
    for (let y = 2; y < 7; y++) grid[y][7] = 1;
    return make({ grid, start: [1, 2], goal: [9, 3] });
  }
  const demo = example();
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    const model = o.model && Array.isArray(o.model.states) ? o.model : demo;
    if (!model.states.length) { window.EXPLAIN.parts.leaf(ctx, "invalid-grid-or-endpoints", 'label', () => ((H.annotationEnabled(o, "invalid") ? H.text(ctx, 'Invalid grid or endpoints', 100, 330, o) : undefined))); ctx.restore(); return; }
    const step = Math.min(model.states.length - 1, Math.max(0, Math.floor(H.num(o.step, o.t * 3)))), state = model.states[step];
    const rows = model.grid.length, cols = model.grid[0].length, cell = Math.min(59, 690 / cols, 420 / rows), x0 = 70, y0 = 180;
    const center = p => [x0 + (p[0] + 0.5) * cell, y0 + (p[1] + 0.5) * cell], key = p => p.join(',');
    const open = new Set(state.open.map(key)), closed = new Set(state.closed.map(key));
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const _partC4287 = window.EXPLAIN.parts.begin(ctx, 'cell-'+x+'-'+y, 'cell', undefined); try {
      H.part(ctx, o, y * cols + x, rows * cols, ...center([x, y]), () => {
        const k = key([x, y]), blocked = model.grid[y][x], color = blocked ? C.dusk : open.has(k) ? C.teal : closed.has(k) ? C.blue : C.navy;
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x0 + x * cell + 2, y0 + y * cell + 2, cell - 4, cell - 4, color, 8)));
        if (blocked) { const p = center([x, y]); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[p[0] - 8, p[1] - 8], [p[0] + 8, p[1] + 8]], C.blueLt, 2, 0.5))); }
        if ((window.EXPLAIN.parts.hot(null, o.highlight === 'open') && open.has(k)) || (window.EXPLAIN.parts.hot(null, o.highlight === 'closed') && closed.has(k))) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...center([x, y]), 4, C.text)));
      });
    } finally { window.EXPLAIN.parts.end(_partC4287); } }
    if (state.path.length > 1) window.EXPLAIN.parts.fragment(ctx, "path", 'region', null, () => (H.line(ctx, state.path.map(center), C.amber, window.EXPLAIN.parts.hot(null, o.highlight === 'path') ? 8 : 5)));
    if (state.current) window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...center(state.current), cell * 0.40, true, o.t)));
    const a = center(model.start), b = center(model.goal);
    window.EXPLAIN.parts.fragment(ctx, "start", 'node', null, () => (H.dot(ctx, ...a, 9, C.tealLt))); window.EXPLAIN.parts.fragment(ctx, "goal", 'node', null, () => (H.dot(ctx, ...b, 9, C.amber)));
    window.EXPLAIN.parts.fragment(ctx, "start", 'node', null, () => (H.nameCall(ctx, 'Start', ...a, 72, 152, o)));
    window.EXPLAIN.parts.fragment(ctx, "goal", 'node', null, () => (H.nameCall(ctx, 'Goal', ...b, 642, 152, o, { color: C.amber })));
    [['Open: frontier', C.teal], ['Closed: expanded', C.blue], ['Obstacle', C.dusk], ['Path', C.amber]].forEach((d, i) => { const _partC5431 = window.EXPLAIN.parts.begin(ctx, 'legend-'+['open','closed','obstacle','path'][i], 'legend', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, 805, 190 + i * 66, 26, 26, d[1], 7))); window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d[0], 850, 215 + i * 66, o)));
    } finally { window.EXPLAIN.parts.end(_partC5431); } });
    window.EXPLAIN.parts.leaf(ctx, "f-g-h", 'label', () => ((H.annotationEnabled(o, "score-formula") ? H.text(ctx, 'f = g + h', 805, 480, o) : undefined))); window.EXPLAIN.parts.leaf(ctx, "h-manhattan-distance", 'label', () => ((H.annotationEnabled(o, "heuristic-description") ? H.text(ctx, 'h: Manhattan distance', 805, 529, o, { color: C.textDim }) : undefined)));
    const score = state.scores.find(s => state.current && key(s.cell) === key(state.current));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "current-score") ? H.text(ctx, score ? `Current: ${score.g} + ${score.h} = ${score.f}` : 'Start in the frontier', 805, 583, o) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "path-result") ? H.text(ctx, state.status === 'found' ? `Shortest path: ${model.cost} steps` : state.status === 'unreachable' ? 'No path on this grid' : `Expanded: ${state.closed.length} cells`, 70, 655, o, { color: C.tealLt }) : undefined)));
    ctx.restore();
  }
  H.register('robotPath', { make, example, draw });
})();
