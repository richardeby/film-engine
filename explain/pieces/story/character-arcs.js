/* EXPLAIN.characterArcs.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   names:[three labels],endings:[three labels]}). All three arcs on one artboard.
   highlight: positive|negative|flat or 0..2. Lines encode the specified relation
   to a constructive belief, not happiness, success, morality scores or tension. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const keys = ['positive', 'negative', 'flat'];
  const starts = ['Mistaken belief', 'Rejects insight', 'Core conviction'];
  const ends = ['Gains insight', 'Deepens error', 'Holds conviction'];
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Three character arcs', 'Simplified belief arcs; a flat arc can still change other people.')));
    ['Positive', 'Negative / fall', 'Flat'].forEach((name, i) => { return window.EXPLAIN.parts.part(ctx, String(keys[i]), 'card', () => {
      const y = 240 + i * 160, p = window.EXPLAIN.parts.progress(H.st(s, i, 3)), h = H.hi(s, keys[i], i);
      const pts = i === 0 ? [[415, y + 35], [560, y + 28], [720, y + 8], [900, y - 12], [1110, y - 15]]
        : i === 1 ? [[415, y - 15], [560, y - 9], [720, y + 8], [900, y + 28], [1110, y + 35]]
          : [[415, y], [1110, y]];
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, 60, y - 78, 1160, 135, p, i === 1 ? C.blue : C.teal, h)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, p, H.col(h, i === 1 ? C.blueLt : C.tealLt), 7)));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, pts, p, s.t, i * .19)));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...pts[0], 10, p, C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...pts[pts.length - 1], 14, p, h ? C.coral : C.tealLt, s.t, h)));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-pts-0", 'label', () => (H.nameCall(ctx, s, pts[0], 83, y + 7, Array.isArray(s.names) ? H.str(s.names[i], name) : name, p, { color: h ? C.coral : C.tealLt })));
        window.EXPLAIN.parts.leaf(ctx, "label-starts-i", 'label', () => (H.text(ctx, starts[i], 412, y - 35, p, { color: C.textDim })));
        window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, Array.isArray(s.endings) ? H.str(s.endings[i], ends[i]) : ends[i], 1190, y - 35, p, { align: 'right', color: C.textDim })));
      }
    }); });
  }); }
  H.register('characterArcs', draw, { keys });
})();
