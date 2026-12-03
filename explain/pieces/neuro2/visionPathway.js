/* EXPLAIN.visionPathway.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:nasal|temporal|lgn|v1. Top-view connection schematic, eyes at top.
   TWO representative bundles per retina: nasal crosses, temporal stays.
   Approximately half cross in humans; NOT an exact fibre count. The post-
   chiasmal segment is the optic tract; LGN -> V1 uses optic radiations.
   No retinal image inversion, visual fields or Meyer's loop drawn. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const routes=[
    {id:'nasal',pts:[[465,224],[535,292],[640,352],[747,406],[830,467]]},
    {id:'nasal',pts:[[815,224],[745,292],[640,352],[533,406],[450,467]]},
    {id:'temporal',pts:[[395,224],[460,292],[505,352],[470,410],[450,467]]},
    {id:'temporal',pts:[[885,224],[820,292],[775,352],[810,410],[830,467]]}
  ];
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    [430,850].forEach((x,i)=>{ return window.EXPLAIN.parts.part(ctx, i ? 'right-eye' : 'left-eye', 'region', () => {
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,198,61,57,C.blue,H.g(o,i,2),H.t(o))));
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,167,18,13,C.blueLt,H.g(o,i,2))));
      const retina=Array.from({length:33},(_,j)=>{const a=j/32*Math.PI;return [x+48*Math.cos(a),191+43*Math.sin(a)];});
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,retina,C.tealLt,6,H.g(o,i,2))));
    }); });
    window.EXPLAIN.parts.part(ctx, "midline", 'axis', () => (H.line(ctx,[[640,268],[640,605]],F.rgba(C.blueLt,0.18),2,H.p(o),[7,9])));
    routes.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, r.id + '-' + (i % 2 === 0 ? 'left' : 'right'), 'edge', () => (H.flow(ctx,F.sample(r.pts),o,i,4,H.hot(o,r.id)?C.coral:r.id==='nasal'?C.amber:C.tealLt))));
    [450,830].forEach((x,i)=>{ return window.EXPLAIN.parts.part(ctx, i ? 'right-relays' : 'left-relays', 'group', () => {
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x,492],[x-14,529],[x,565]],o,i,2,C.amber)));
      window.EXPLAIN.parts.part(ctx, 'lgn', 'node', () => (H.node(ctx,x,478,29,'lgn',o,i,2)));
      window.EXPLAIN.parts.part(ctx, 'v1', 'node', () => (H.node(ctx,x,584,35,'v1',o,i,2,C.blue)));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "label-retina", 'label', () => (H.call(ctx,[395,224],60,150,'Retina',o)));
    window.EXPLAIN.parts.leaf(ctx, "label-optic-nerve", 'label', () => (H.call(ctx,[480,310],60,310,'Optic nerve',o)));
    window.EXPLAIN.parts.leaf(ctx, "label-optic-chiasm", 'label', () => (H.call(ctx,[640,352],1210,300,'Optic chiasm',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-optic-tract", 'label', () => (H.call(ctx,[791,430],1210,427,'Optic tract',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-lgn-thalamus", 'label', () => (H.cardName(ctx,[450,478],60,475,'LGN (thalamus)',o)));
    window.EXPLAIN.parts.leaf(ctx, "label-v1", 'label', () => (H.cardName(ctx,[450,584],60,594,'V1',o)));
    window.EXPLAIN.parts.leaf(ctx, "label-optic-radiations", 'label', () => (H.call(ctx,[824,532],1210,583,'Optic radiations',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-nasal-fibres-cross-half-temporal-fibres-stay-simplified-top-view", 'label', () => (H.note(ctx,'Nasal fibres cross (~half); temporal fibres stay. Simplified top view.',o)));
    H.end(ctx);
  }
  H.register('visionPathway',{draw,routes});
})();
