/* EXPLAIN.lobes.draw(ctx,V,{p,t,labels,highlight,alpha})
   Four lobes in the established left lateral brain, anterior at left.
   highlight: frontal|parietal|temporal|occipital (or array/map).
   anchor(name,V) returns the labelled point in pack pixels through V. */
(function () {
  'use strict';
  const C=window.FLAT.C;
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.neuro2, K=EX.kit, P=EX.parts;
  const B = { ox: 360, oy: 190, s: 560 };
  const A = Object.fromEntries(['frontal','parietal','temporal','occipital'].map(k => [k, EX.brain.anchor(k, B)]));
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const pop = {}; Object.keys(A).forEach(k => { pop[k] = K.hot(o.highlight,{id:k}); });
    EX.brain.draw(ctx, B, { t: o.t, alpha: ctx.globalAlpha * F.ease.out(P.build(H.g(o))), pop, stem: false });
    P.link(ctx, "label", 'label', "frontal", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.frontal[0],y:A.frontal[1],lx:60,ly:180,text:'Frontal lobe',p:H.g(o,0,4),t:o.t,labels:o.labels,i: 0,n: 4}))));
    P.link(ctx, "label", 'label', "parietal", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.parietal[0],y:A.parietal[1],lx:1220,ly:180,text:'Parietal lobe',p:H.g(o,1,4),t:o.t,labels:o.labels,side: 'left',i: 1,n: 4}))));
    P.link(ctx, "label", 'label', "temporal", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.temporal[0],y:A.temporal[1],lx:60,ly:575,text:'Temporal lobe',p:H.g(o,2,4),t:o.t,labels:o.labels,i: 2,n: 4}))));
    P.link(ctx, "label", 'label', "occipital", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.occipital[0],y:A.occipital[1],lx:1220,ly:575,text:'Occipital lobe',p:H.g(o,3,4),t:o.t,labels:o.labels,side: 'left',i: 3,n: 4}))));
    P.leaf(ctx, "label-left-side-front-at-left-boundaries-simplified", 'label', () => (H.note(ctx, 'Left side; front at left. Boundaries simplified.', o)));
    });
  }
  K.register('lobes',{draw,anchor: (name,V) => H.anchor(A[name] || A.frontal,V)});
})();
