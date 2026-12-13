/* EXPLAIN.worldWeb.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   nodes:[four labels],details:[four strings],edgeLabels:[four strings],
   feedbackLabels:[four strings],feedback=true,activeEdge:0..7}).
   Clockwise nodes: geography,economy,politics,culture; edges i -> (i+1)%4;
   feedback reverses each edge on a separate lane. highlight: node key, node index,
   edge0..7. Amber moving dots indicate possible influence, not causal certainty. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const keys = ['geography', 'economy', 'politics', 'culture'];
  const names = ['Geography', 'Economy', 'Politics', 'Culture'];
  const details = ['River routes', 'Trade', 'Port rules', 'River rituals'];
  const labels = ['enables trade', 'funds power', 'shapes practice', 'shapes land use'];
  const feedback = ['reshapes land', 'regulates trade', 'legitimizes rules', 'inspires customs'];
  const nodes = [[275, 236], [1005, 236], [1005, 525], [275, 525]];
  const forward = [[[448, 211], [832, 211]], [[1063, 312], [1063, 448]], [[832, 548], [448, 548]], [[216, 448], [216, 312]]];
  const reverse = [[[832, 259], [448, 259]], [[947, 448], [947, 312]], [[448, 500], [832, 500]], [[332, 312], [332, 448]]];
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Worldbuilding as a web', 'Possible influences in one invented setting; not fixed laws.')));
    for (let i = 0; i < 4; i++) { const _partToken2 = R.begin(ctx, String('edge' + i), 'group'); try {
      const p = R.progress(K.progress(s.p,{i,n:4,spread:.5})), h = K.hot(s.highlight,{id:'edge' + i,index:i + 4}) || (s.activeEdge === i ? 1 : 0);
      R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, forward[i], p, h ? C.coral : C.tealLt)));
      R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, forward[i], p, s.t, i * .21)));
      if (s.feedback !== false) {
        const hr = K.hot(s.highlight,{id:'edge' + (i + 4),index:i + 8}) || (s.activeEdge === i + 4 ? 1 : 0);
        R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, reverse[i], p, hr ? C.coral : C.blueLt, [8, 7])));
        if (hr) R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, reverse[i], p, s.t, i * .21)));
      }
    } finally { R.end(_partToken2); } }
    nodes.forEach(([x, y], i) => { return R.part(ctx, String(keys[i]), 'node', () => {
      const p = R.progress(K.progress(s.p,{i,n:4,spread:.5})), h = K.hot(s.highlight,{id:keys[i],index:i});
      R.leaf(ctx, "panel", 'card', () => (H.card(ctx, x - 165, y - 69, 330, 138, p, i % 2 ? C.blue : C.teal, h)));
       {
        R.leaf(ctx, "label-text", 'label', () => (H.text(ctx, Array.isArray(s.nodes) ? H.str(s.nodes[i], names[i]) : names[i], x, y - 10, p, { size: 40, align: 'center' })));
        R.leaf(ctx, "label-text", 'label', () => (H.text(ctx, Array.isArray(s.details) ? H.str(s.details[i], details[i]) : details[i], x, y + 42, p, { align: 'center', color: C.textDim, weight: 400 })));
      }
    }); });
    if (s.labels) {
      // Top/bottom edges get two readable lanes. Side edges use a central key.
      R.leaf(ctx, "label-s-p", 'label', () => (K.callout(ctx,{x:[640, 211][0],y:[640, 211][1],lx:510,ly:145,text:String(Array.isArray(s.edgeLabels) ? H.str(s.edgeLabels[0], labels[0]) : labels[0]),p:s.p,t:s.t,labels:s.labels,color:C.tealLt})));
      if (s.feedback !== false) R.leaf(ctx, "label-s-p", 'label', () => (H.text(ctx, Array.isArray(s.feedbackLabels) ? H.str(s.feedbackLabels[0], feedback[0]) : feedback[0], 640, 309, s.p, { align: 'center', color: C.blueLt })));
      R.leaf(ctx, "label-s-p", 'label', () => (H.text(ctx, Array.isArray(s.edgeLabels) ? H.str(s.edgeLabels[2], labels[2]) : labels[2], 640, 610, s.p, { align: 'center' })));
      if (s.feedback !== false) R.leaf(ctx, "label-s-p", 'label', () => (H.text(ctx, Array.isArray(s.feedbackLabels) ? H.str(s.feedbackLabels[2], feedback[2]) : feedback[2], 640, 476, s.p, { align: 'center', color: C.blueLt })));
      // Side captions sit outside their arrow pairs, with explicit newlines.
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, 'Land /\ncustoms', 57, 375, s.p, { color: C.textDim })));
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, 'Trade /\nrules', 1105, 375, s.p, { color: C.textDim })));
      const maxEdge = s.feedback === false ? 3 : 7;
      const edge = Math.max(0, Math.min(maxEdge, Math.floor(K.number(s.activeEdge,{fallback:1})))), i = edge % 4, back = edge >= 4;
      const from = back ? (i + 1) % 4 : i, to = back ? i : (i + 1) % 4;
      const custom = back ? s.feedbackLabels : s.edgeLabels, fallback = back ? feedback[i] : labels[i];
      const caption = (n) => Array.isArray(s.nodes) ? H.str(s.nodes[n], names[n]) : names[n];
      R.leaf(ctx, "label-s-p", 'label', () => (H.text(ctx, caption(from) + ' > ' + caption(to), 640, 365, s.p, { align: 'center' })));
      R.leaf(ctx, "label-s-p", 'label', () => (H.text(ctx, Array.isArray(custom) ? H.str(custom[i], fallback) : fallback, 640, 423, s.p, { align: 'center', color: C.amber })));
    }
  }); }
  K.register('worldWeb',{draw, keys, defaults: { names, details, labels, feedback } });
})();
