/* EXPLAIN.threeAct.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,names,
   beats:[{at:0..1,label:string}]}). Up to six beats; optional names: three act labels.
   highlight: setup|confrontation|resolution, beat0..beat5, or index (acts 0..2,
   beats 3..8). Shared state conventions in _helpers.js. Positions are illustrative. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const defaults = [{ at: 0.12, label: 'Inciting\nincident' }, { at: 0.25, label: 'Plot point 1' },
    { at: 0.5, label: 'Midpoint' }, { at: 0.75, label: 'Plot point 2' },
    { at: 0.88, label: 'Climax' }, { at: 0.99, label: 'Resolution' }];
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Three-act structure', 'One screenwriting model; beat positions are illustrative.')));
    const acts = ['Setup', 'Confrontation', 'Resolution'], keys = ['setup', 'confrontation', 'resolution'];
    const boxes = [[80, 264], [360, 560], [936, 264]];
    boxes.forEach(([x, w], i) => { return R.part(ctx, String(keys[i]), 'card', () => {
      const p = R.progress(K.progress(s.p,{i,n:3,spread:.5})), h = K.hot(s.highlight,{id:keys[i],index:i});
      R.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 300, w, 145, p, i === 1 ? C.blue : C.teal, h)));
       {
        R.leaf(ctx, "label-text", 'label', () => (H.text(ctx, 'Act ' + (i + 1), x + w / 2, 349, p, { align: 'center', color: C.textDim })));
        R.leaf(ctx, "label-text", 'label', () => (H.text(ctx, Array.isArray(s.names) ? H.str(s.names[i], acts[i]) : acts[i], x + w / 2, 407, p, { align: 'center' })));
      }
    }); });
    R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[80, 477], [1200, 477]], s.p, C.blueLt)));
    const beats = (Array.isArray(s.beats) ? s.beats : defaults).slice(0, 6);
    beats.forEach((raw, i) => { return R.part(ctx, String('beat' + i), 'group', () => {
      const b = H.options(raw), at = F.clamp(K.number(b.at,{fallback:(i + 0.5) / Math.max(1, beats.length)})), x = 80 + 1120 * at;
      const p = R.progress(K.progress(s.p,{i,n:beats.length,spread:.5})), h = K.hot(s.highlight,{id:'beat' + i,index:i + 3});
      const top = i % 2 === 0, ly = top ? 190 : 570, by = top ? 270 : 477;
      const lx = !Array.isArray(s.beats) ? [70, 285, 560, 790, 1000, 1025][i] : Math.max(70, Math.min(1000, x - 60));
      if (top) R.leaf(ctx, "line", 'edge', () => (K.path(ctx,{points:[[x, 270], [x, 298]],p:F.ease.out(p),trim:true,stroke:C.amber,width:3})));
      R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, by, 10, p, h ? C.coral : C.amber, s.t, h)));
      const text = H.str(b.label, 'Beat ' + (i + 1)).split('\n');
      R.leaf(ctx, "label-text-0", 'label', () => (H.stageName(ctx, s, [x, by], lx, ly, text[0], p, { sub: text[1], color: h ? C.coral : C.amber })));
    }); });
  }); }
  K.register('threeAct',{draw, defaults });
})();
