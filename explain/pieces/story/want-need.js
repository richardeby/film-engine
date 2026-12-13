/* EXPLAIN.wantNeed.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,want,need,
   choice,relation}). Short strings can contain explicit newlines.
   highlight: want|need|choice or 0..2; relation is the caption joining the two.
   Defaults are one original example; no universal diagnosis of characters. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Want versus need', 'One growth-arc lens; wants and needs can also align.')));
    const p0 = R.progress(K.progress(s.p,{i:0,n:3,spread:.5})), p1 = R.progress(K.progress(s.p,{i:1,n:3,spread:.5})), p2 = R.progress(K.progress(s.p,{i:2,n:3,spread:.5}));
    R.leaf(ctx, "panel", 'card', () => (H.card(ctx, 90, 185, 440, 265, p0, C.blue, K.hot(s.highlight,{id:'want',index:0}))));
    R.leaf(ctx, "panel", 'card', () => (H.card(ctx, 750, 185, 440, 265, p1, C.teal, K.hot(s.highlight,{id:'need',index:1}))));
    R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[544, 310], [732, 310]], p1, C.coral)));
    R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[732, 338], [544, 338]], p1, C.tealLt)));
    R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[310, 460], [310, 558], [390, 558]], p2, C.blueLt)));
    R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[970, 460], [970, 558], [890, 558]], p2, C.tealLt)));
    R.leaf(ctx, "panel", 'card', () => (H.card(ctx, 390, 500, 500, 120, p2, C.teal, K.hot(s.highlight,{id:'choice',index:2}))));
    R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, [[970, 460], [970, 558], [890, 558]], p2, s.t)));
     {
      R.leaf(ctx, "label-want-conscious-goal", 'label', () => (H.stageName(ctx, s, [310, 205], 125, 145, 'Want: conscious goal', p0, { color: C.blueLt })));
      R.leaf(ctx, "label-need-inner-growth", 'label', () => (H.stageName(ctx, s, [970, 205], 785, 145, 'Need: inner growth', p1)));
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, H.str(s.want, 'Win the race\nalone.'), 310, 295, p0, { align: 'center', size: 40 })));
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, H.str(s.need, 'Learn to trust\na teammate.'), 970, 295, p1, { align: 'center', size: 40 })));
      R.leaf(ctx, "label-text", 'label', () => (H.text(ctx, H.str(s.relation, 'Friction'), 640, 278, p1, { align: 'center', color: C.coral })));
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, H.str(s.choice, 'Choice under pressure:\naccept help?'), 640, 545, p2, { align: 'center' })));
    }
  }); }
  K.register('wantNeed',{draw});
})();
