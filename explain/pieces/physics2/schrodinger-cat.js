/* EXPLAIN.schrodingerCat.draw(ctx,V,{p,t,alpha,labels,highlight:{box,record},
     measured:false, outcome:'alive'|'dead'}). Thought-experiment illustration.
   Before: symbolic correlated alternatives, not two physical cats or a known
   classical mixture. After: caller-selected outcome, no random collapse model.
   No claim that macroscopic coherence survives real environmental decoherence. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  function cat(ctx, x, y, alive, color) { return H.scope(ctx, "cat", 'region', () => {
    H.leaf(ctx, "box", 'region', () => (H.box(ctx, x - 65, y, 130, 70, color, 35)));
    H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, x + 50, y - 5, 43, color)));
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x + 15, y - 24); ctx.lineTo(x + 15, y - 66); ctx.lineTo(x + 45, y - 39); H.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.beginPath(); ctx.moveTo(x + 65, y - 40); ctx.lineTo(x + 91, y - 64); ctx.lineTo(x + 88, y - 16); H.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 57, y + 40], [x - 95, y + 25], [x - 95, y - 5]], color, 16)));
    if (alive) for (const xx of [x + 38, x + 68]) H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, xx, y - 9, 4, C.ink)));
    else for (const xx of [x + 38, x + 68]) {
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 5, y - 14], [xx + 5, y - 4]], C.ink, 3)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 5, y - 4], [xx + 5, y - 14]], C.ink, 3)));
    }
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 48, y + 10], [x + 58, y + 10]], C.ink, 3)));
  }); }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), measured = o.measured === true, alive = o.outcome !== 'dead';
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Schrödinger’s cat — a thought experiment', measured ? 'One recorded outcome in this selected example' : 'An ideal quantum description correlates atom and cat')));
    H.scope(ctx, "box", 'region', () => (H.part(ctx, s, 0, 4, () => {
      H.reference(ctx, 'box', 'region', () => (H.box(ctx, 160, 215, 960, 325, H.accent(s, 'box', C.tealDk), 28)));
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, 180, 235, 920, 285, C.ink, 20)));
      if (!measured) {
        cat(ctx, 420, 385, true, C.tealLt); cat(ctx, 880, 385, false, C.blueLt);
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 310, 300, 14, C.tealLt))); H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 770, 300, 14, C.blueLt)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[330, 300], [430, 330]], C.tealLt, 3))); H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[790, 300], [890, 330]], C.blueLt, 3)));
        H.leaf(ctx, "+", 'label', () => (H.content(ctx, s, '+', 635, 390, { size: 62, align: 'center' })));
      } else {
        cat(ctx, 640, 385, alive, H.accent(s, 'record', C.tealLt));
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 530, 300, 14, C.tealLt)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[550, 300], [650, 330]], C.tealLt, 3)));
      }
    })));
    if (!measured) {
      H.leaf(ctx, "undecayed ↔ alive", 'label', () => (H.content(ctx, s, 'undecayed ↔ alive', 420, 495, { align: 'center' })));
      H.leaf(ctx, "decayed ↔ dead", 'label', () => (H.content(ctx, s, 'decayed ↔ dead', 880, 495, { align: 'center' })));
      H.reference(ctx, "correlated alternatives", 'label', () => (H.call(ctx, s, 'correlated alternatives', 640, 270, 80, 595)));
    } else H.reference(ctx, "call", 'label', () => (H.call(ctx, s, alive ? 'undecayed ↔ alive' : 'decayed ↔ dead', 640, 300, 80, 595)));
    H.leaf(ctx, "Symbolic branches; real cats rapidly decohere in their environment.", 'label', () => (H.note(ctx, s, 'Symbolic branches; real cats rapidly decohere in their environment.')));
    ctx.restore();
  }
  H.register('schrodingerCat', { draw });
})();
