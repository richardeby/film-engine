/* EXPLAIN.freytag.draw(ctx, V, {p=1,t=0,labels=true,alpha=1,highlight,title,note,
   names:[five labels]}). highlight: introduction|rise|climax|fall|catastrophe,
   zero-based index, array, or strength map. Historical five-part dramatic model;
   height is schematic development, not measured tension. V: 1280x720 artboard. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const keys = ['introduction', 'rise', 'climax', 'fall', 'catastrophe'];
  const names = ['Introduction', 'Rise', 'Climax', 'Fall', 'Catastrophe'];
  const pts = [[150, 510], [390, 345], [640, 180], [890, 345], [1130, 510]];
  const labels = [[64, 580], [240, 277], [570, 132], [929, 277], [985, 580]];
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, "Freytag's pyramid", 'Historical dramatic model; geometry is schematic.')));
    R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[150, 620], [1140, 620]], s.p, C.blueLt)));
    for (let i = 0; i < pts.length; i++) { const _partToken3 = R.begin(ctx, String(keys[i]), 'group'); try {
      const p = R.progress(K.progress(s.p,{i,n:5,spread:.5})), h = K.hot(s.highlight,{id:keys[i],index:i});
      if (i) { R.leaf(ctx, "line", 'edge', () => (K.path(ctx,{points:[pts[i - 1], pts[i]],p:F.ease.out(p),trim:true,stroke:H.col(h, C.teal),width:11}))); R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, [pts[i - 1], pts[i]], p, s.t, i * 0.13))); }
      R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, pts[i][0], pts[i][1], i === 2 ? 19 : 13, p, H.col(h, C.tealLt), s.t, h)));
      R.leaf(ctx, "label-pts-i", 'label', () => (H.stageName(ctx, s, pts[i], labels[i][0], labels[i][1], Array.isArray(s.names) ? H.str(s.names[i], names[i]) : names[i], p,
        { color: h ? C.coral : C.tealLt })));
    } finally { R.end(_partToken3); } }
  }); }
  K.register('freytag',{draw, keys: keys.slice() });
})();
