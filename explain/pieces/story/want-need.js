/* EXPLAIN.wantNeed.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,want,need,
   choice,relation}). Short strings can contain explicit newlines.
   highlight: want|need|choice or 0..2; relation is the caption joining the two.
   Defaults are one original example; no universal diagnosis of characters. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Want versus need', 'One growth-arc lens; wants and needs can also align.')));
    const p0 = window.EXPLAIN.parts.progress(H.st(s, 0, 3)), p1 = window.EXPLAIN.parts.progress(H.st(s, 1, 3)), p2 = window.EXPLAIN.parts.progress(H.st(s, 2, 3));
    window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, 90, 185, 440, 265, p0, C.blue, H.hi(s, 'want', 0))));
    window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, 750, 185, 440, 265, p1, C.teal, H.hi(s, 'need', 1))));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[544, 310], [732, 310]], p1, C.coral)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[732, 338], [544, 338]], p1, C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[310, 460], [310, 558], [390, 558]], p2, C.blueLt)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[970, 460], [970, 558], [890, 558]], p2, C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, 390, 500, 500, 120, p2, C.teal, H.hi(s, 'choice', 2))));
    window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, [[970, 460], [970, 558], [890, 558]], p2, s.t)));
     {
      window.EXPLAIN.parts.leaf(ctx, "label-want-conscious-goal", 'label', () => (H.stageName(ctx, s, [310, 205], 125, 145, 'Want: conscious goal', p0, { color: C.blueLt })));
      window.EXPLAIN.parts.leaf(ctx, "label-need-inner-growth", 'label', () => (H.stageName(ctx, s, [970, 205], 785, 145, 'Need: inner growth', p1)));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, H.str(s.want, 'Win the race\nalone.'), 310, 295, p0, { align: 'center', size: 40 })));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, H.str(s.need, 'Learn to trust\na teammate.'), 970, 295, p1, { align: 'center', size: 40 })));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, H.str(s.relation, 'Friction'), 640, 278, p1, { align: 'center', color: C.coral })));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, H.str(s.choice, 'Choice under pressure:\naccept help?'), 640, 545, p2, { align: 'center' })));
    }
  }); }
  H.register('wantNeed', draw);
})();
