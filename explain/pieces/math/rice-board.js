/* EXPLAIN.riceBoard.draw(ctx,V,{p,t,labels,highlight,alpha,square:64}).
   1..64, row-major, one grain then doubling. highlight: square index 1..64.
   amounts(n) returns exact decimal STRINGS via BigInt (never floating point).
   Board cells show order, not grain volume. No attempt to draw 2^63 grains. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  function amounts(n) {
    n = H.integer(n, 64, 1, 64); const q = BigInt(2) ** BigInt(n - 1);
    return { square: n, onSquare: q.toString(), total: (q * BigInt(2) - BigInt(1)).toString() };
  }
  const comma = str => str.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return;
    const d = amounts(o.square === undefined ? Math.floor(s.t) + 1 : o.square);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Doubling rice on a chessboard', 'Square n holds 2ⁿ⁻¹ grains.')));
    const cell = 50, ox = 80, oy = 185;
    for (let i = 0; i < 64; i++) { const _partC945=window.EXPLAIN.parts.begin(ctx,'square-'+(i+1),'cell',undefined); try {H.group(ctx, s, i, 64, () => {
      const x = ox + (i % 8) * cell, y = oy + Math.floor(i / 8) * cell;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 46, 46, i + 1 === d.square || window.EXPLAIN.parts.hot(null, i + 1 === s.highlight) ? C.coral : ((Math.floor(i / 8) + i % 8) % 2 ? C.tealDk : C.blue), i < d.square ? 1 : 0.35, 6)));
      if (i < d.square) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.ellipse(x + 23, y + 23, 4, 8, 0.5, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); }
    });} finally {window.EXPLAIN.parts.end(_partC945);}}
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'Square ' + d.square, 540, 210, { size: 40 })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "square-description") ? H.text(ctx, s, 'On this square', 540, 280, { color: C.amber }) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, comma(d.onSquare), 540, 332)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "total-heading") ? H.text(ctx, s, 'Total through this square', 540, 415, { color: C.tealLt }) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "total-value") ? H.text(ctx, s, comma(d.total), 540, 467) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "total-formula") ? H.text(ctx, s, 'Total = 2ⁿ − 1', 540, 555) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'One rice icon marks a filled square; it does not show grain count.'))); ctx.restore();
  }
  H.register('riceBoard', { draw, amounts });
})();
