/* EXPLAIN.diceSums.draw(ctx,V,{p,t,labels,highlight:7,alpha,sides:6}).
   Independent fair dice, sides 2..6. highlight is the chosen sum.
   distribution(sides) returns ordered-pair counts and exact denominator. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  function distribution(sides = 6) {
    sides = H.integer(sides, 6, 2, 6); const counts = Array(2 * sides - 1).fill(0);
    for (let a = 1; a <= sides; a++) for (let b = 1; b <= sides; b++) counts[a + b - 2]++;
    return { sides, counts, total: sides * sides };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return; const d = distribution(o.sides), selected = H.integer(o.highlight, d.sides + 1, 2, 2 * d.sides);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Two fair dice: sums are not equally likely', 'Independent dice; every ordered pair has probability 1/' + d.total + '.')));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'Die 2 →', 170, 175, { color: C.textDim })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'Ways per sum', 660, 175, { color: C.textDim })));
    const cell = 54, x = 115, y = 235;
    for (let i = 0; i < d.sides; i++) {
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, i + 1, x + i * cell + 24, 220, { align: 'center' })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, i + 1, 85, y + i * cell + 36, { align: 'right' })));
      for (let j = 0; j < d.sides; j++) { const _partC1250=window.EXPLAIN.parts.begin(ctx,'dice-'+(i+1)+'-'+(j+1),'cell',undefined); try {H.group(ctx, s, i * d.sides + j, d.total, () => {
        const sum = i + j + 2;
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x + j * cell, y + i * cell, 49, 49, sum === selected ? C.coral : C.tealDk, 1, 8)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, sum, x + j * cell + 24, y + i * cell + 37, { align: 'center' })));
      });} finally {window.EXPLAIN.parts.end(_partC1250);}}
    }
    const bx = 560, base = 560, bw = 600 / d.counts.length;
    d.counts.forEach((count, i) => window.EXPLAIN.parts.part(ctx, 'sum-'+(i+2), 'bar', () => (H.group(ctx, s, i, d.counts.length, () => {
      const h = count / d.sides * 290, xx = bx + i * bw;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, xx + 6, base - h, bw - 12, h, i + 2 === selected ? C.coral : C.blue, 1, 6)));
      if (i + 2 === selected) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, xx + bw / 2, base - h / 2, bw * 0.8, C.amber, 0.12 + 0.04 * Math.sin(s.t * 2))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, count, xx + bw / 2, base - h - 16, { align: 'center' })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, i + 2, xx + bw / 2, 608, { align: 'center' })));
    }))));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[bx, base], [1160, base]], C.blueLt, 3, window.EXPLAIN.parts.progress(s.p))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'Die 1 ↓', 115, 608, { color: C.textDim })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'P(sum = ' + selected + ') = ' + d.counts[selected - 2] + '/' + d.total + (d.sides === 6 && selected === 7 ? ' = 1/6 — the most likely sum.' : '. Bars count ordered pairs.'))));
    ctx.restore();
  }
  H.register('diceSums', { draw, distribution });
})();
