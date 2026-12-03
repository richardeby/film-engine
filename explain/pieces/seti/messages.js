/* EXPLAIN.messages.draw(ctx,V,{p,t,alpha,labels,highlight,mode})
   mode 'arecibo' (default) or 'carried'. Highlights grid, record, plaque.
   Arecibo: exact grid DIMENSIONS ONLY, no invented historical bits.
   Carried: symbolic record/plaque icons, explicitly not facsimiles.
   grid(ctx,x,y,columns,rows,cell,p) is a generic layout helper (no payload).
   No unsupported historical bit array or copied illustration is embedded. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  function grid(ctx, x, y, columns, rows, cell, p = 1) { return H.scope(ctx, "message-grid", 'region', () => {
    columns = F.clamp(Math.floor(H.num(columns, 23)), 1, 100);
    rows = F.clamp(Math.floor(H.num(rows, 73)), 1, 100);
    cell = F.clamp(H.num(cell, 6), 1, 20);
    const n = Math.floor(rows * F.ease.out(H.unit(p)));
    for (let r = 0; r < n; r++) for (let c = 0; c < columns; c++) { H.scope(ctx, "detail-" + c, 'region', () => {
      ctx.fillStyle = F.rgba(C.tealLt, 0.22); H.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(x + c * cell, y + r * cell, cell - 1, cell - 1)));
    }); }
  }); }
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    if (o.mode === 'carried') {
      H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Messages carried into space', 'Physical artifacts aboard spacecraft')));
      H.scope(ctx, "record", 'region', () => (H.item(ctx, o, 0, 2, 340, 320, () => {
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 116, C.amber)));
        for (let r = 35; r <= 108; r += 8) H.scope(ctx, "ring-" + r, 'region', () => (H.ring(ctx, 0, 0, r, C.ink, 0.22, 2)));
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 27, C.amberCore))); H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 7, C.ink)));
        if (H.hot(o, 'record')) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 0, 0, 126)));
      })));
      H.scope(ctx, "plaque", 'region', () => (H.item(ctx, o, 1, 2, 935, 320, () => {
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, -160, -104, 320, 208, C.amber, 1)));
        // Generic etched human figures only: not a reconstruction of the artwork.
        [-60, 50].forEach((x, i) => { return H.scope(ctx, "human-" + i, 'region', () => {
          H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, x, -48, 14, C.ink, 0.75)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, -26], [x, 33], [x - 20, 76]], C.ink, 5, 0.75)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 33], [x + 20, 76]], C.ink, 5, 0.75)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 26, i ? 9 : -47], [x, -8], [x + 27, 12]], C.ink, 5, 0.75)));
        }); });
        if (H.hot(o, 'plaque')) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-160, 114], [160, 114]], C.coral, 4)));
      })));
      H.reference(ctx, 'record', 'label', () => (H.callout(ctx, o, 'record', 340, 350, 100, 485, 'Voyager Golden Record', '1977 • sounds and images')));
      H.reference(ctx, 'plaque', 'label', () => (H.callout(ctx, o, 'plaque', 935, 350, 760, 485, 'Pioneer plaques', 'Pioneer 10 and 11')));
      H.leaf(ctx, "Launched 1972 and 1973", 'label', () => (H.label(ctx, o, 'Launched 1972 and 1973', 935, 604, { align: 'center' })));
      H.leaf(ctx, "Symbolic icons, not facsimiles • carried, not broadcast", 'label', () => (H.note(ctx, o, 'Symbolic icons, not facsimiles • carried, not broadcast')));
    } else {
      H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'The Arecibo message', '1974 • a radio transmission')));
      H.scope(ctx, "message", 'region', () => (H.item(ctx, o, 0, 2, 170, 174, q => grid(ctx, 0, 0, 23, 73, 6, q))));
      H.reference(ctx, 'grid', 'label', () => (H.callout(ctx, o, 'grid', 306, 330, 480, 220, '1,679 bits', '23 × 73 = 1,679')));
      H.leaf(ctx, "23 columns", 'label', () => (H.content(ctx, o, '23 columns', 240, 654, { align: 'center' })));
      H.leaf(ctx, "73 rows", 'label', () => (H.content(ctx, o, '73 rows', 350, 422)));
      H.leaf(ctx, "A grid can turn bits into a picture", 'label', () => (H.label(ctx, o, 'A grid can turn bits into a picture', 520, 420)));
      H.leaf(ctx, "Layout only", 'label', () => (H.label(ctx, o, 'Layout only', 520, 510, { color: C.amber })));
      H.leaf(ctx, "Original bit pattern not reproduced", 'label', () => (H.label(ctx, o, 'Original bit pattern not reproduced', 520, 565)));
      H.leaf(ctx, "Grid positions only; these are not transmitted zeroes.", 'label', () => (H.note(ctx, o, 'Grid positions only; these are not transmitted zeroes.')));
    }
    ctx.restore();
  }
  EX.messages = { draw, grid }; EX.parts.attach(EX.messages, "messages"); EX.pieces.messages = EX.messages;
})();
