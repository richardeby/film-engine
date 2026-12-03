/* ============================================================================
   explain/pieces/network.js [explain-lab]: many neurons wired together, with
   firing cascades that light up paths.
   ----------------------------------------------------------------------------
   EXPLAIN.network.make({seed, n, box: [x0, y0, x1, y1], inside(x, y), k})
     -> a net: nodes (cell bodies) in the box (and inside() when given), each
        wired to its k nearest neighbours by a gently curved fibre.
   EXPLAIN.network.draw(ctx, V, net, o)
     o: {t, alpha, build (0..1: nodes and fibres grow in, a stagger from the
        left), cascades: [{at: [x, y] (start near this point), t0, speed
        (units/s), depth, color}], dim (0..1)}
   A cascade is a breadth-first spread from the start node: each fibre carries
   a spark from one cell to the next, and a cell flashes as the spark arrives.
   ========================================================================== */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;

  function make(o) {
    const R = F.rng(o.seed || 1), n = o.n || 100, b = o.box || [0, 0, 1, 1], k = o.k || 3;
    const nodes = [], minD = o.minDist || Math.sqrt((b[2] - b[0]) * (b[3] - b[1]) / n) * 0.55;
    let guard = 0;
    while (nodes.length < n && guard++ < n * 200) {
      const x = F.lerp(b[0], b[2], R()), y = F.lerp(b[1], b[3], R());
      if (o.inside && !o.inside(x, y)) continue;
      if (nodes.some((q) => Math.hypot(q.x - x, q.y - y) < minD)) continue;
      nodes.push({ x, y, r: 0.55 + R() * 0.45, ph: R() * F.TAU, stubs: [R() * F.TAU, R() * F.TAU, R() * F.TAU] });
    }
    const edges = [], key = {};
    nodes.forEach((a, i) => {
      const near = nodes.map((q, j) => [Math.hypot(q.x - a.x, q.y - a.y), j]).filter((d) => d[1] !== i).sort((p, q) => p[0] - q[0]).slice(0, k);
      for (const [d, j] of near) {
        const id = Math.min(i, j) + ':' + Math.max(i, j); if (key[id]) continue; key[id] = 1;
        const q = nodes[j], mx = (a.x + q.x) / 2, my = (a.y + q.y) / 2, nx = -(q.y - a.y), ny = q.x - a.x, bend = (R() - 0.5) * 0.5;
        const pts = F.sample([[a.x, a.y], [mx + nx * bend, my + ny * bend], [q.x, q.y]], false, 8);
        edges.push({ a: i, b: j, pts, len: F.poly(pts).len, h: R() });
      }
    });
    const adj = nodes.map(() => []);
    edges.forEach((e, ei) => { adj[e.a].push(ei); adj[e.b].push(ei); });
    return { nodes, edges, adj, box: b, unit: minD, cache: {} };
  }

  /* arrival times of one cascade: a breadth-first spread through about 80% of the fibres, up to `depth` steps */
  function spread(net, c) {
    const id = JSON.stringify([c.at, c.t0, c.speed, c.depth, c.seed || 0]);
    if (net.cache[id]) return net.cache[id];
    let start = 0, best = 1e9;
    net.nodes.forEach((q, i) => { const d = Math.hypot(q.x - c.at[0], q.y - c.at[1]); if (d < best) { best = d; start = i; } });
    const arr = new Array(net.nodes.length).fill(Infinity), depth = new Array(net.nodes.length).fill(0), tree = [];
    arr[start] = c.t0; let frontier = [start];
    const R = F.rng(7 + (c.seed || 0) * 31 + start);
    for (let d = 0; d < (c.depth || 4) && frontier.length; d++) {
      const next = [];
      for (const u of frontier) {
        for (const ei of net.adj[u]) {
          const e = net.edges[ei], v = e.a === u ? e.b : e.a;
          if (arr[v] < Infinity || R() > (c.p || 0.8)) continue;
          arr[v] = arr[u] + e.len / (c.speed || 0.5) + 0.04;
          depth[v] = d + 1; tree.push({ ei, from: u, to: v, t0: arr[u], t1: arr[v] }); next.push(v);
        }
      }
      frontier = next;
    }
    return (net.cache[id] = { start, arr, tree });
  }

  function draw(ctx, V, net, o = {}) {
    const t = o.t || 0, A = o.alpha !== undefined ? o.alpha : 1; if (A <= 0) return;
    const build = o.build !== undefined ? o.build : 1, dim = o.dim || 0;
    const bx0 = net.box[0], bw = net.box[2] - net.box[0];
    const grow = (x) => F.ease.out(EX.parts.progress(F.stagger(build, Math.round((x - bx0) / bw * 20), 21, 0.65)));
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // fibres
    const lw = Math.max(1.2, V.s * net.unit * 0.05);
    for (const e of net.edges) {const _parts0=EX.parts.begin(ctx, 'edge-' + e.a + '-' + e.b, 'edge', undefined);try {
      const a = net.nodes[e.a], g = Math.min(grow(a.x), grow(net.nodes[e.b].x)); if (g <= 0) continue;
      const P = F.poly(F.map(e.pts, V));
      ctx.strokeStyle = F.rgba(C.blueLt, (0.2 + 0.06 * Math.sin(t * 0.8 + e.h * 6)) * A * (1 - 0.5 * dim)); ctx.lineWidth = lw;
      ctx.beginPath(); F.line(ctx, F.sub(P, 0, g)); ctx.stroke();
    }finally{EX.parts.end(_parts0);}}
    // cascades
    const flash = new Array(net.nodes.length).fill(0);
    for (const c of o.cascades || []) {
      const S = spread(net, c);
      for (const s of S.tree) {const _parts1=EX.parts.begin(ctx, 'signal-' + s.ei, 'mark', undefined);try {
        if (t < s.t0) continue;
        const e = net.edges[s.ei];
        let pts = F.map(e.pts, V); if (e.a !== s.from) pts = pts.slice().reverse();
        const P = F.poly(pts), u = (t - s.t0) / (s.t1 - s.t0);
        const after = t - s.t1;
        if (u <= 1.3) F.spark(ctx, P, Math.min(u, 1.3), 0.4, c.color || C.amber, lw * 1.6, A);
        if (after > 0 && after < 1.6) F.glowStroke(ctx, pts, c.color || C.amber, lw, A * 0.5 * (1 - after / 1.6), null);
      }finally{EX.parts.end(_parts1);}}
      S.arr.forEach((ta, i) => { const d = t - ta; if (d >= 0 && d < 1.2) flash[i] = Math.max(flash[i], 1 - d / 1.2); });
    }
    // cell bodies with dendrite stubs; a cell flashes when a spark arrives
    const r0 = V.s * net.unit * 0.16;
    for (let i = 0; i < net.nodes.length; i++) {const _parts2=EX.parts.begin(ctx, 'cell-' + i, 'cell', undefined);try {
      const q = net.nodes[i], g = grow(q.x); if (g <= 0) continue;
      const p = F.pt([q.x, q.y], V), r = r0 * q.r * F.ease.back(g, 1.8) * (1 + 0.06 * Math.sin(t * 2 + q.ph));
      ctx.strokeStyle = F.rgba(C.tealLt, 0.5 * A); ctx.lineWidth = Math.max(1, r * 0.35);
      for (const a of q.stubs) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a) * r * 2.3, p[1] + Math.sin(a) * r * 2.3); ctx.stroke(); }
      ctx.fillStyle = F.mix(C.teal, C.amber, flash[i], A); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, F.TAU); ctx.fill();
      ctx.fillStyle = F.rgba('#d8fff7', 0.35 * A); ctx.beginPath(); ctx.arc(p[0] - r * 0.3, p[1] - r * 0.3, r * 0.4, 0, F.TAU); ctx.fill();
      if (flash[i] > 0) { F.glow(ctx, p[0], p[1], r * 6, C.amber, 0.7 * flash[i] * A); F.ring(ctx, p[0], p[1], r, r * 5, 1 - flash[i], C.amber, 2, A); }
    }finally{EX.parts.end(_parts2);}}
    ctx.restore();
  }

  /* the screen point of a cascade's start cell (for a word that names it) */
  const startPoint = (net, c, V) => { const S = spread(net, c), q = net.nodes[S.start]; return F.pt([q.x, q.y], V); };

  EX.network = { make, draw, spread, startPoint };
  EX.parts.attach(EX.network, 'network', 3);
  EX.pieces.network = EX.network;
})();
