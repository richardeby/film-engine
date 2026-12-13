/* EXPLAIN.touchPathway.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:receptor|cord|medulla|thalamus|s1. Body fine touch/vibration:
   dorsal columns (ipsilateral) -> medullary nuclei -> decussation -> medial
   lemniscus -> VPL thalamus -> primary somatosensory cortex.
   NOT pain/temperature or face touch. DRG and internal capsule omitted. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    P.part(ctx, "skin", 'group', () => (H.box(ctx,90,465,150,80,C.tealDk,H.g(o))));
    for(let i=0;i<4;i++)P.link(ctx, 'skin-layer-' + (i + 1), 'region', "skin", () => (H.line(ctx,[[110,481+i*14],[220,481+i*14]],F.rgba(C.tealLt,0.3),2,H.g(o,i,4))));
    P.part(ctx, 'receptor', 'node', () => (H.node(ctx,165,495,24,'receptor',o)));
    P.leaf(ctx, 'cord', 'mark', () => (H.box(ctx,356,300,65,258,K.hot(o.highlight,{id:'cord'})?C.coral:C.blue,H.g(o))));
    P.part(ctx, "receptor-to-medulla", 'edge', () => (H.flow(ctx,[[193,495],[387,495],[387,270],[520,270]],o,0,4)));
    P.part(ctx, 'medulla', 'node', () => (H.node(ctx,555,270,31,'medulla',o,1,4)));
    P.part(ctx, "medulla-crossing-to-thalamus", 'edge', () => (H.flow(ctx,[[586,270],[646,270],[727,330],[808,270],[895,270]],o,2,4)));
    P.part(ctx, "thalamus-to-s1", 'edge', () => (H.flow(ctx,[[954,270],[1080,270]],o,3,4)));
    P.part(ctx, 'thalamus', 'node', () => (H.node(ctx,925,270,29,'thalamus',o,2,4,C.blue)));
    P.part(ctx, 's1', 'node', () => (H.node(ctx,1120,270,36,'s1',o,3,4,C.blue)));
    P.part(ctx, "midline", 'axis', () => (H.line(ctx,[[727,210],[727,390]],F.rgba(C.blueLt,0.35),2,H.p(o),[6,9])));
    P.link(ctx, "label", 'label', "receptor", () => (H.cardName(ctx,[165,495],60,606,'Skin receptor',o)));
    P.link(ctx, "label", 'label', "cord", () => (H.cardName(ctx,[387,420],60,333,'Spinal cord',o,{sub:'Same-side ascent'})));
    P.link(ctx, "label", 'label', "medulla", () => (H.cardName(ctx,[555,270],435,155,'Medulla',o)));
    P.link(ctx, "label", 'label', "thalamus", () => (H.cardName(ctx,[925,270],1210,425,'VPL thalamus',o,{side:'left'})));
    P.link(ctx, "label", 'label', "s1", () => (H.cardName(ctx,[1120,270],1210,155,'Somatosensory',o,{side:'left',sub:'Cortex (S1)',nameSub:true})));
    P.leaf(ctx, "label-crosses-in-medulla", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:727,y:330,lx:670,ly:575,text:'Crosses in medulla',p:H.g(o),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "label-body-fine-touch-vibration-face-pain-and-temperature-differ", 'label', () => (H.note(ctx,'Body fine touch / vibration; face, pain and temperature differ.',o)));
    });
  }
  K.register('touchPathway',{draw});
})();
