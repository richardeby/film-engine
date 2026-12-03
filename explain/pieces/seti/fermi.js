/* EXPLAIN.fermi.draw(ctx,V,{p,t,alpha,labels,highlight,branches})
   branches: up to six {id,lines:[shortLine,shortLine]}; same neutral style.
   Highlight id. Layout is reusable for any question/hypothesis tree.
   Default proposals are neither exhaustive, exclusive nor ranked; the equal
   branches do not encode probabilities. All endings remain open questions. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const BRANCHES = [
    { id: 'rare', lines: ['Life or intelligence', 'may be rare'] },
    { id: 'short', lines: ['Detectable phases', 'may be brief'] },
    { id: 'distance', lines: ['Distances may', 'limit contact'] },
    { id: 'search', lines: ['Our search may', 'be too limited'] },
    { id: 'quiet', lines: ['Others may', 'remain quiet'] },
    { id: 'timing', lines: ['We may not', 'overlap in time'] },
  ];
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const branches = Array.isArray(o.branches) && o.branches.length ? o.branches.slice(0, 6) : BRANCHES;
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'The Fermi paradox', '“Where is everybody?”')));
    H.scope(ctx, "question", 'region', () => (H.item(ctx, o, 0, 7, 640, 210, () => {
      H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 46, C.tealDk))); H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 0, 0, 47, C.tealLt, 0.7 + 0.1 * Math.sin(o.t * 1.5))));
      H.leaf(ctx, "?", 'label', () => (H.content(ctx, o, '?', 0, 18, { size: 54, align: 'center' })));
    })));
    branches.forEach((raw, i) => { return H.scope(ctx, raw.id, 'region', () => {
      const d = raw || {}, col = H.hot(o, d.id) ? C.coral : C.tealLt;
      const x = 230 + i % 3 * 410, y = i < 3 ? 365 : 550, q = window.EXPLAIN.parts.progress(H.build(o, i + 1, 7));
      const elbowY = i < 3 ? 284 : 465;
      // Lower-row leaders travel in gutters, avoiding the upper-row text.
      const route = i < 3 ? [[640, 256], [640, elbowY], [x, elbowY], [x, y - 60]] :
        [[640, 256], [i === 3 ? 25 : i === 5 ? 1255 : 435, 277], [i === 3 ? 25 : i === 5 ? 1255 : 435, elbowY], [x, elbowY], [x, y - 60]];
      if (q > 0) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, F.sub(F.poly(route), 0, F.ease.out(q)), col, 3, 0.55)));
      H.scope(ctx, "card", 'region', () => (H.item(ctx, o, i + 1, 7, x, y, () => {
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, -185, -55, 370, 125, C.ink, 0.7)));
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, -55, 6, col)));
        const lines = Array.isArray(d.lines) ? d.lines.slice(0, 2) : ['Possible answer', 'Unconfirmed'];
        lines.forEach((line, j) => H.scope(ctx, "line-" + j, 'region', () => (H.content(ctx, o, line, 0, -4 + j * 45, { align: 'center' }))));
        if (H.hot(o, d.id)) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-150, 57], [150, 57]], col, 3, 0.8 + 0.1 * Math.sin(o.t * 2))));
      })));
    }); });
    H.leaf(ctx, "Proposals, not findings • unranked, overlapping, incomplete", 'label', () => (H.note(ctx, o, 'Proposals, not findings • unranked, overlapping, incomplete')));
    ctx.restore();
  }
  EX.fermi = { draw, BRANCHES }; EX.parts.attach(EX.fermi, "fermi"); EX.pieces.fermi = EX.fermi;
})();
