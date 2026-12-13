/* EXPLAIN.sceneSequel.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   examples:[six short strings]}). highlight: goal|conflict|disaster|reaction|
   dilemma|decision or 0..5. Swain's craft model: decision proposes the next goal.
   Disaster means setback in this model; scene/sequel lengths need not match. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const keys = ['goal', 'conflict', 'disaster', 'reaction', 'dilemma', 'decision'];
  const names = ['Goal', 'Conflict', 'Disaster', 'Reaction', 'Dilemma', 'Decision'];
  const examples = ['Reach the ferry', 'Bridge is shut', 'Last ferry\nleaves', 'Shock, then worry', 'Wait, or risk\na ford?', 'Try the ford'];
  const pos = [[85, 203], [485, 203], [885, 203], [885, 440], [485, 440], [85, 440]];
  const paths = [[[404, 284], [474, 284]], [[804, 284], [874, 284]], [[1040, 375], [1040, 429]],
    [[874, 523], [804, 523]], [[474, 523], [404, 523]], [[85, 523], [43, 523], [43, 284], [75, 284]]];
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Scene and sequel', "Swain's craft model; the decision launches a new goal.")));
     { R.leaf(ctx, "label-scene-action", 'label', () => (H.text(ctx, 'SCENE: action', 85, 155, s.p, { color: C.tealLt }))); R.leaf(ctx, "label-sequel-response", 'label', () => (H.text(ctx, 'SEQUEL: response', 680, 413, s.p, { color: C.blueLt }))); }
    pos.forEach(([x, y], i) => { return R.part(ctx, String(keys[i]), 'card', () => {
      const p = R.progress(K.progress(s.p,{i,n:6,spread:.5})), h = K.hot(s.highlight,{id:keys[i],index:i}), col = i < 3 ? C.teal : C.blue;
      R.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, y, 310, 164, p, col, h)));
      R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, paths[i], R.progress(K.progress(s.p,{i:Math.min(5, i + 1),n:6,spread:.5})), i === 5 ? C.amber : C.tealLt)));
      R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx, paths[i], p, s.t, i / 6)));
       {
        R.leaf(ctx, "label-names-i", 'label', () => (H.nameCall(ctx, s, [x + 22, y + 22], x + 52, y + 49, names[i], p, { size: 40, color: h ? C.coral : C.tealLt })));
        R.leaf(ctx, "label", 'label', () => (H.lines(ctx, Array.isArray(s.examples) ? H.str(s.examples[i], examples[i]) : examples[i], x + 155, y + 105, p, { align: 'center', weight: 400 })));
      }
    }); });
  }); }
  K.register('sceneSequel',{draw, keys, examples });
})();
