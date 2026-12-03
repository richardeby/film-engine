/* EXPLAIN.flow.node(ctx,V,{id,x,y,w:220,h:104,shape:'box'|'pill'|'circle',
     label,sub,icon,color,labelSize:36,subSize:28},o); arrow(ctx,V,[[x,y],...],o={p,t,signal:false,label,
     labelAt:[x,y],color,width:5,highlight:0,labels:true,alpha:1}).
   flow.layout({nodes:[{id,...}],edges:[{from,to,...}]},{x:150,y:200,w:980,h:350,
     direction:'right'|'down',nodeW:200,nodeH:96}) -> {nodes,edges} or {error}.
   DAG layout uses longest-path ranks; supports branches/merges/disconnected nodes.
   flow.draw(ctx,V,graph,o) -> graph. Explicit coordinates override layout use.
   o.highlight = node-id array. Edge routes are optional world-coordinate points.
   Shapes and connectors are diagram conventions, not quantitative dimensions. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.connect, C = F.C;
  function node(ctx, V, n = {}, o = {}) {return window.EXPLAIN.parts.leaf(ctx,String(n.id == null ? "node" : n.id),'node',()=>{
    const q = H.state(o); if (!window.EXPLAIN.parts.build(q.p) || !q.alpha) return;
    const v = H.view(V), at = H.point([H.num(n.x), H.num(n.y)], v);
    const w = H.pos(n.w, 220) * v.s, h = H.pos(n.h, 104) * v.s;
    const e = F.ease.back(q.p, 1.15), hi = H.unit(o.highlight);
    ctx.save(); ctx.globalAlpha *= q.alpha * F.ease.out(q.p);
    ctx.translate(at[0], at[1] + 12 * (1 - e)); ctx.scale(0.86 + 0.14 * e, 0.86 + 0.14 * e);
    const color = H.color(n.color, C.teal), radius = Math.min(w, h) / 2;
    const shape = () => { ctx.beginPath();
      if (n.shape === 'circle') ctx.arc(0, 0, radius, 0, F.TAU);
      else F.rrect(ctx, -w / 2, -h / 2, w, h, n.shape === 'pill' ? h / 2 : 24 * v.s);
    };
    if (hi) window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glow(ctx, 0, 0, Math.max(w, h) * 0.64, C.amber, hi * (0.16 + 0.025 * Math.sin(q.t * 2.4)))));
    ctx.save(); ctx.translate(0, 6); shape(); ctx.fillStyle = F.rgba(C.ink, 0.28); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); ctx.restore();
    const gradient = ctx.createLinearGradient(-w * 0.3, -h / 2, w * 0.25, h / 2);
    gradient.addColorStop(0, F.mixHex(color, C.tealLt, 0.22)); gradient.addColorStop(0.5, color);
    gradient.addColorStop(1, F.mixHex(color, C.tealDk, 0.34));
    shape(); ctx.fillStyle = gradient; window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    // A soft inner light and one rim, rather than a nested button outline.
    ctx.save(); shape(); ctx.clip();
    const light = ctx.createRadialGradient(-w * 0.22, -h * 0.35, 0, -w * 0.22, -h * 0.35, Math.max(w, h) * 0.8);
    light.addColorStop(0, F.rgba(C.tealLt, 0.16)); light.addColorStop(1, F.rgba(C.tealLt, 0));
    ctx.fillStyle = light; window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (ctx.fillRect(-w / 2, -h / 2, w, h))); ctx.restore();
    shape(); ctx.strokeStyle = F.rgba(hi ? C.amber : C.tealLt, hi ? 0.75 : 0.25 + 0.04 * Math.sin(q.t * 1.7));
    ctx.lineWidth = hi ? 2.5 : 1.5; window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
    if (n.icon && EX.icons) EX.icons.draw(ctx, null, n.icon, { x: n.shape === 'circle' ? 0 : -w / 2 + 36,
      y: 0, size: Math.min(46, h * 0.55), labels: false, p: 1, t: q.t, color: C.text });
    if (n.label) {
      const outside = n.shape === 'circle' && n.icon, withIcon = n.icon && n.shape !== 'circle';
      const x = withIcon ? -w / 2 + 76 : 0, align = withIcon ? 'left' : 'center';
      const y = outside ? h / 2 + 44 : n.sub ? -12 : 12;
      window.EXPLAIN.parts.leaf(ctx, "label-n-label", 'label', () => (H.label(ctx, n.label, x, y, 1, { align, color: C.text, size: Math.max(28, H.num(n.labelSize, 36)) })));
      if ((q.labels || !outside) && n.sub) window.EXPLAIN.parts.leaf(ctx, "label-n-sub", 'label', () => (H.label(ctx, n.sub, x, outside ? y + 44 : 32, 1,
        { align, color: C.textDim, weight: 400, size: Math.max(28, H.num(n.subSize, 28)) })));
    }
    ctx.restore();
  });}
  function arrow(ctx, V, points, o = {}) {return window.EXPLAIN.parts.leaf(ctx,String(o.id == null ? "arrow" : o.id),'edge',()=>{
    const q = H.state(o), pts = H.list(points);
    if (!window.EXPLAIN.parts.build(q.p) || !q.alpha || pts.length < 2 || pts.some(p => !Array.isArray(p) || !Number.isFinite(p[0]) || !Number.isFinite(p[1]))) return;
    const mapped = F.map(pts, H.view(V)), P = F.poly(mapped); if (P.len < 0.001) return;
    const col = H.unit(o.highlight) ? C.coral : H.color(o.color, C.blueLt), e = F.ease.out(q.p);
    ctx.save(); ctx.globalAlpha *= q.alpha;
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, mapped, e, { smooth: false, color: col, width: H.pos(o.width, 5), head: 12 })));
    if (o.signal && q.p === 1) window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, P, F.mod(q.t / H.pos(o.period, 3), 1), 0.13, C.amber, 4)));
    if (o.label) { const a = o.labelAt ? H.point(o.labelAt, V) : F.at(P, 0.5);
      window.EXPLAIN.parts.leaf(ctx, "label-o-label", 'label', () => (H.label(ctx, o.label, a[0], a[1] - 20, q.p, { align: 'center' }))); }
    ctx.restore();
  });}
  function validate(g) {
    if (!g || !Array.isArray(g.nodes) || !Array.isArray(g.edges)) return 'Flow needs nodes and edges';
    const ids = new Set();
    for (const n of g.nodes) { if (!n || n.id == null || ids.has(n.id)) return 'Use unique node IDs'; ids.add(n.id); }
    for (const e of g.edges) if (!e || !ids.has(e.from) || !ids.has(e.to)) return 'An edge has an unknown node';
    return null;
  }
  function layout(g, o = {}) {
    const error = validate(g); if (error) return { error };
    const nodes = g.nodes.map(n => Object.assign({}, n)), index = new Map(nodes.map((n, i) => [n.id, i]));
    const deg = nodes.map(() => 0), rank = nodes.map(() => 0), adj = nodes.map(() => []);
    g.edges.forEach(e => { const a = index.get(e.from), b = index.get(e.to); deg[b]++; adj[a].push(b); });
    const queue = []; deg.forEach((d, i) => { if (!d) queue.push(i); }); let count = 0;
    for (let k = 0; k < queue.length; k++) { const a = queue[k]; count++;
      for (const b of adj[a]) { rank[b] = Math.max(rank[b], rank[a] + 1); if (--deg[b] === 0) queue.push(b); }
    }
    if (count !== nodes.length) return { error: 'Flow layout needs an acyclic graph' };
    const max = Math.max(0, ...rank), down = o.direction === 'down';
    const x = H.num(o.x, 150), y = H.num(o.y, 200), w = H.pos(o.w, 980), h = H.pos(o.h, 350);
    for (let r = 0; r <= max; r++) {
      const row = nodes.map((n, i) => i).filter(i => rank[i] === r);
      row.forEach((i, j) => { const u = max ? r / max : 0.5, v = (j + 0.5) / row.length;
        nodes[i].x = x + (down ? v : u) * w; nodes[i].y = y + (down ? u : v) * h;
        nodes[i].w = H.pos(nodes[i].w, H.pos(o.nodeW, 200)); nodes[i].h = H.pos(nodes[i].h, H.pos(o.nodeH, 96));
      });
    }
    return { nodes, edges: g.edges.map(e => Object.assign({}, e)) };
  }
  function port(n, toward, pad = 12) {
    const dx = toward.x - n.x, dy = toward.y - n.y, w = H.pos(n.w, 220) / 2, h = H.pos(n.h, 104) / 2;
    const d = Math.hypot(dx, dy); if (!d) return [n.x, n.y];
    const k = n.shape === 'circle' ? Math.min(w, h) / d : 1 / Math.max(Math.abs(dx) / w, Math.abs(dy) / h);
    return [n.x + dx * k + dx / d * pad, n.y + dy * k + dy / d * pad];
  }
  function route(a, b, e = {}) { return Array.isArray(e.points) ? e.points : [port(a, b), port(b, a)]; }
  function draw(ctx, V, g, o = {}) {
    const error = validate(g); if (error) return H.notice(ctx, V, error, o);
    if (g.nodes.some(n => !Number.isFinite(n.x) || !Number.isFinite(n.y))) return H.notice(ctx, V, 'Flow nodes need x and y', o);
    const q = H.state(o), byId = new Map(g.nodes.map(n => [n.id, n]));
    g.edges.forEach((e, i) => window.EXPLAIN.parts.part(ctx, String(e.id == null ? 'edge-' + e.from + '-' + e.to : e.id), 'edge', () => (arrow(ctx, V, route(byId.get(e.from), byId.get(e.to), e), Object.assign({}, o, e,
      { p: window.EXPLAIN.parts.progress(F.stagger(q.p, i, g.edges.length, 0.35)), highlight: window.EXPLAIN.parts.hot(null, H.selected(o.highlight, e.id)) ? 1 : 0 })))));
    g.nodes.forEach((n, i) => window.EXPLAIN.parts.part(ctx, String(n.id), 'node', () => (node(ctx, V, n, Object.assign({}, o, { p: window.EXPLAIN.parts.progress(F.stagger(q.p, i, g.nodes.length, 0.45)),
      highlight: window.EXPLAIN.parts.hot(null, H.selected(o.highlight, n.id)) ? 1 : 0 })))));
    return g;
  }
  EX.parts.attach({node,arrow}, 'flow', 3);
  H.register('flow', { node, arrow, layout, draw, validate, port, route });
  EX.parts.attach(EX.flow, 'flow', 3, ['node','arrow']);
})();
