/* EXPLAIN.showTell.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,example,
   pair:{tell,show,detail,kind}}). example: cold|nervous; custom pair optional.
   tell/show may contain explicit newlines (<=3 lines); detail is an exact phrase
   wholly within one show line. highlight: tell|show|detail or 0..2. labels:false keeps the Tell/Show panel names and example sentences;
   detail callouts, their underline/colour overlay, title and note hide. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const examples = {
    cold: { tell: 'The room was cold.', show: 'Mira cupped the mug.\nCold bit her fingertips\nthrough the thin gloves.', detail: 'Cold bit her fingertips', kind: 'Touch' },
    nervous: { tell: 'Jon was nervous.', show: 'Jon tapped the doorframe.\nHis keys rattled\nin his damp palm.', detail: 'His keys rattled', kind: 'Sound' },
  };
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Show and tell: two useful tools', 'Telling compresses; showing invites inference. Neither is a rule.')));
    const original = Object.prototype.hasOwnProperty.call(examples, s.example) ? examples[s.example] : examples.cold, raw = H.options(s.pair);
    const pair = {}; ['tell', 'show', 'detail', 'kind'].forEach((key) => { pair[key] = H.str(raw[key], original[key]); });
    const p0 = window.EXPLAIN.parts.progress(H.st(s, 0, 2)), p1 = window.EXPLAIN.parts.progress(H.st(s, 1, 2));
    window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, 55, 165, 525, 360, p0, C.blue, H.hi(s, 'tell', 0))));
    window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, 620, 165, 605, 360, p1, C.teal, H.hi(s, 'show', 1))));
     {
      window.EXPLAIN.parts.leaf(ctx, "label-tell", 'label', () => (H.text(ctx, 'TELL', 88, 226, p0, { color: C.blueLt, size: 40 })));
      window.EXPLAIN.parts.leaf(ctx, "label-show", 'label', () => (H.text(ctx, 'SHOW', 653, 226, p1, { color: C.tealLt, size: 40 })));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, pair.tell, 88, 329, p0, { size: 38, weight: 400, step: 54 })));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, pair.show, 653, 307, p1, { size: 38, weight: 400, step: 54 })));
      const rows = pair.show.split('\n');
      const row = pair.detail ? rows.findIndex((line) => line.includes(pair.detail)) : -1;
      if (s.labels && row >= 0) {
        ctx.save(); ctx.font = F.font(38, 400);
        const start = rows[row].indexOf(pair.detail), x = 653 + ctx.measureText(rows[row].slice(0, start)).width;
        const width = ctx.measureText(pair.detail).width, y = 307 + row * 54;
        const col = H.hi(s, 'detail', 2) ? C.coral : C.amber;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y + 8], [x + width, y + 8]], p1, col, 4)));
        window.EXPLAIN.parts.leaf(ctx, "label-pair-detail", 'label', () => (H.text(ctx, pair.detail, x, y, p1, { size: 38, weight: 400, color: col })));
        window.EXPLAIN.parts.leaf(ctx, "label-callout", 'label', () => (H.call(ctx, s, [x, y + 8], 100, 589, pair.kind + ' detail', p1, { color: col })));
        ctx.restore();
      }
    }
  }); }
  H.register('showTell', draw, { examples });
})();
