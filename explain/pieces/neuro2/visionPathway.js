/* EXPLAIN.visionPathway.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:nasal|temporal|lgn|v1. Top-view connection schematic, eyes at top.
   TWO representative bundles per retina: nasal crosses, temporal stays.
   Approximately half cross in humans; NOT an exact fibre count. The post-
   chiasmal segment is the optic tract; LGN -> V1 uses optic radiations.
   No retinal image inversion, visual fields or Meyer's loop drawn. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const routes=[
    {id:'nasal',pts:[[465,224],[535,292],[640,352],[747,406],[830,467]]},
    {id:'nasal',pts:[[815,224],[745,292],[640,352],[533,406],[450,467]]},
    {id:'temporal',pts:[[395,224],[460,292],[505,352],[470,410],[450,467]]},
    {id:'temporal',pts:[[885,224],[820,292],[775,352],[810,410],[830,467]]}
  ];
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    [430,850].forEach((x,i)=>{ return P.part(ctx, i ? 'right-eye' : 'left-eye', 'region', () => {
      H.oval(ctx,x,198,61,57,C.blue,H.g(o,i,2),o.t);
      H.oval(ctx,x,167,18,13,C.blueLt,H.g(o,i,2));
      const retina=Array.from({length:33},(_,j)=>{const a=j/32*Math.PI;return [x+48*Math.cos(a),191+43*Math.sin(a)];});
      H.line(ctx,retina,C.tealLt,6,H.g(o,i,2));
    }); });
    P.part(ctx, "midline", 'axis', () => (H.line(ctx,[[640,268],[640,605]],F.rgba(C.blueLt,0.18),2,H.p(o),[7,9])));
    routes.forEach((r,i)=>P.part(ctx, r.id + '-' + (i % 2 === 0 ? 'left' : 'right'), 'edge', () => (H.flow(ctx,F.sample(r.pts),o,i,4,K.hot(o.highlight,{id:r.id})?C.coral:r.id==='nasal'?C.amber:C.tealLt))));
    [450,830].forEach((x,i)=>{ return P.part(ctx, i ? 'right-relays' : 'left-relays', 'group', () => {
      H.flow(ctx,[[x,492],[x-14,529],[x,565]],o,i,2,C.amber);
      P.part(ctx, 'lgn', 'node', () => (H.node(ctx,x,478,29,'lgn',o,i,2)));
      P.part(ctx, 'v1', 'node', () => (H.node(ctx,x,584,35,'v1',o,i,2,C.blue)));
    }); });
    P.leaf(ctx, "label-retina", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:395,y:224,lx:60,ly:150,text:'Retina',p:H.g(o),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "label-optic-nerve", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:480,y:310,lx:60,ly:310,text:'Optic nerve',p:H.g(o),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "label-optic-chiasm", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:640,y:352,lx:1210,ly:300,text:'Optic chiasm',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.leaf(ctx, "label-optic-tract", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:791,y:430,lx:1210,ly:427,text:'Optic tract',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.leaf(ctx, "label-lgn-thalamus", 'label', () => (H.cardName(ctx,[450,478],60,475,'LGN (thalamus)',o)));
    P.leaf(ctx, "label-v1", 'label', () => (H.cardName(ctx,[450,584],60,594,'V1',o)));
    P.leaf(ctx, "label-optic-radiations", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:824,y:532,lx:1210,ly:583,text:'Optic radiations',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.leaf(ctx, "label-nasal-fibres-cross-half-temporal-fibres-stay-simplified-top-view", 'label', () => (H.note(ctx,'Nasal fibres cross (~half); temporal fibres stay. Simplified top view.',o)));
    });
  }
  K.register('visionPathway',{draw,routes});
})();
