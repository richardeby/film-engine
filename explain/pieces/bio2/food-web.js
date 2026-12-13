/* EXPLAIN.foodWeb.draw(ctx,V,{p,t,labels,highlight,nodes,edges}).
   nodes: [{id,label,x,y,kind:'plant'|'herbivore'|'predator'}], edges: [[food,eater]].
   Defaults: a deliberately small grassland web. Geometry is user supplied for
   custom webs. Invalid nodes/edges are skipped. highlight is any node id.
   Animated amber dots travel FOOD -> CONSUMER, representing energy transfer,
   not organisms or measured rates. sample() returns independent data copies. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const NODES = [
    { id: 'grass', label: 'Grass', x: 170, y: 522, kind: 'plant' },
    { id: 'grasshopper', label: 'Grasshopper', x: 487, y: 522, kind: 'herbivore' },
    { id: 'rabbit', label: 'Rabbit', x: 170, y: 262, kind: 'herbivore' },
    { id: 'frog', label: 'Frog', x: 807, y: 522, kind: 'predator' },
    { id: 'snake', label: 'Snake', x: 807, y: 262, kind: 'predator' },
    { id: 'hawk', label: 'Hawk', x: 1110, y: 262, kind: 'predator' },
  ];
  const EDGES = [['grass', 'grasshopper'], ['grass', 'rabbit'], ['grasshopper', 'frog'], ['frog', 'snake'], ['rabbit', 'hawk'], ['snake', 'hawk']];
  const sample = () => ({ nodes: NODES.map((n) => Object.assign({}, n)), edges: EDGES.map((e) => e.slice()) });
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const ns = (Array.isArray(o.nodes) ? o.nodes : NODES).filter((n) => n && typeof n.id === 'string' && Number.isFinite(n.x) && Number.isFinite(n.y));
      const map = new Map(ns.map((n) => [n.id, n])), edges = Array.isArray(o.edges) ? o.edges : EDGES;
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A food web connects feeding paths', 'Arrows point from food to consumer')));
      edges.forEach((e, i) => { return window.EXPLAIN.parts.part(ctx, e[0] + '-to-' + e[1], 'edge', () => {
        if (!Array.isArray(e)) return; const a = map.get(e[0]), b = map.get(e[1]); if (!a || !b || a === b) return;
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy); if (len < 170) return;
        let pts = [[a.x + dx / len * 88, a.y + dy / len * 88], [b.x - dx / len * 88, b.y - dy / len * 88]];
        // A top route keeps the rabbit->hawk edge clear of intervening nodes.
        if (a.id === 'rabbit' && b.id === 'hawk') pts = [[a.x + 50, a.y - 67], [400, 156], [900, 156], [b.x - 46, b.y - 70]];
        const p = H.build(o, i, edges.length), aopt = Object.assign({}, o, { p });
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, aopt, pts, { color: C.blueLt, width: 4, smooth: false })));
        if (p >= 1) {
          const pos = F.at(F.poly(pts), F.mod(o.t * 0.16 + i * 0.17, 1));
          window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, pos[0], pos[1], 16, C.amber, 0.3))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, pos[0], pos[1], 4, 4, C.amber)));
        }
      }); });
      ns.forEach((n, i) => { return window.EXPLAIN.parts.part(ctx, n.id, 'node', () => {
        const p = H.build(o, i, ns.length);
        window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, n.x, n.y, p, () => {
          window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, 0, 70, 70, C.navy, n.kind === 'plant' ? C.teal : C.blue)));
          if (n.kind === 'plant') {
            for (let j = -2; j <= 2; j++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[j * 12, 35], [j * 16 + Math.sin(o.t + j) * 2, -36 + Math.abs(j) * 12]], C.tealLt, 7)));
          } else if (n.id === 'snake') {
            const pts = [[-37, 25], [-7, 35], [20, 15], [-20, -8], [-10, -29], [33, -20]];
            ctx.beginPath(); F.spline(ctx, pts); ctx.strokeStyle = C.blue; ctx.lineWidth = 17; window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 35, -20, 15, 10, C.blueLt))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 40, -24, 2.5, 2.5, C.ink)));
          } else if (n.id === 'grasshopper') {
            for (let j = 0; j < 3; j++) for (const side of [-1, 1])
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-16 + j * 13, side * 5], [-28 + j * 16, side * (j === 0 ? 33 : 22)], [-37 + j * 18, side * 35]], C.tealLt, 3)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, -5, 0, 33, 12, C.teal))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 30, -4, 13, 13, C.tealLt)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-30, -2], [11, -2]], C.tealDk, 2)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[35, -14], [44, -35]], C.tealLt, 2))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[31, -15], [28, -37]], C.tealLt, 2)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 35, -8, 3, 3, C.ink)));
          } else if (n.id === 'frog') {
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, -27, 21, 19, 15, C.blue))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 27, 21, 19, 15, C.blue)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, 8, 28, 30, C.blueLt)));
            for (const side of [-1, 1]) {
              window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, side * 17, -19, 11, 12, C.blueLt)));
              window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, side * 17, -21, 4, 4, C.ink)));
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[side * 22, 18], [side * 32, 39], [side * 45, 39]], C.blueLt, 5)));
            }
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-11, 0], [11, 0]], C.blue, 2)));
          } else if (n.id === 'hawk') {
            const wing = [[-4, -4], [-45, -37], [-38, 0], [-12, 30], [7, 11]];
            ctx.beginPath(); F.spline(ctx, wing, true); ctx.fillStyle = C.blue; window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 6, 10, 19, 29, C.blueLt))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 24, -15, 15, 15, C.blueLt)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[34, -14], [45, -11], [39, -5]], C.tealLt, 4)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 28, -20, 3, 3, C.ink)));
            for (const x of [0, 14]) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 35], [x, 43], [x + 8, 43]], C.tealLt, 3)));
          } else {
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, 4, 38, 26, n.kind === 'herbivore' ? C.teal : C.blue)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 27, -13, 17, 17, n.kind === 'herbivore' ? C.tealLt : C.blueLt)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 33, -17, 3, 3, C.ink)));
            if (n.id === 'rabbit') for (const x of [19, 31]) window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, x, -40, 6, 19, C.tealLt)));
            if (n.id === 'rabbit') {
              window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, -34, 9, 10, 10, C.tealLt)));
              window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, -18, 28, 20, 7, C.tealLt))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 24, 27, 14, 6, C.tealLt)));
            }
          }
        })));
        H.focus(ctx, o, n.id, n.x, n.y, 79);
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx, Object.assign({}, o, { p }), n.label || n.id, n.x, n.y + 111, { align: 'center' })));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-selected-links-only-decomposers-and-many-other-feeding-paths-omi", 'label', () => (H.note(ctx, o, 'Selected links only; decomposers and many other feeding paths omitted.')));
    });
  }
  K.register('foodWeb', { draw, sample });
})();
