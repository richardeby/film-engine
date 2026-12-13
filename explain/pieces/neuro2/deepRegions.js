/* EXPLAIN.deepRegions.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'midline' (thalamus/hypothalamus/callosal arch) or 'striatum'.
   highlight:thalamus|hypothalamus|callosum|caudate|putamen.
   Projected schematic; striatum is lateral to the midline, not on this section.
   anchor(name,V) returns pack-space callout targets through V. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const A={thalamus:[670,367],hypothalamus:[603,429],callosum:[667,266],caudate:[598,300],putamen:[663,414]};
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    H.brain(ctx,o,{ox:365,oy:186,s:550});
    if(o.mode==='striatum') {
      const caud=F.sample([[550,367],[556,310],[612,281],[691,296],[749,346],[751,418],[706,463]]);
      P.leaf(ctx, 'caudate', 'edge', () => (H.line(ctx,caud,K.hot(o.highlight,{id:'caudate'})?C.coral:C.tealLt,24,H.g(o))));
      P.leaf(ctx, 'putamen', 'mark', () => (H.oval(ctx,663,414,53,75,K.hot(o.highlight,{id:'putamen'})?C.coral:C.blue,H.g(o,1,2),o.t)));
      P.link(ctx, "label", 'label', "caudate", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.caudate[0],y:A.caudate[1],lx:60,ly:190,text:'Caudate nucleus',p:H.g(o),t:o.t,labels:o.labels}))));
      P.link(ctx, "label", 'label', "putamen", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.putamen[0],y:A.putamen[1],lx:1220,ly:190,text:'Putamen',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
      P.leaf(ctx, "label-dorsal-striatum", 'label', () => (H.txt(ctx,'Dorsal striatum',640,572,o,{align:'center',color:C.amber})));
      P.leaf(ctx, "label-part-of-the-basal-ganglia", 'label', () => (H.txt(ctx,'Part of the basal ganglia',640,617,o,{align:'center'})));
      P.leaf(ctx, "label-off-midline-projection-ventral-striatum-and-other-nuclei-omitted", 'label', () => (H.note(ctx,'Off-midline projection; ventral striatum and other nuclei omitted.',o)));
    } else {
      const cc=F.sample([[510,340],[510,290],[566,258],[653,250],[747,272],[785,317],[775,346]]);
      P.leaf(ctx, 'callosum', 'edge', () => (H.line(ctx,cc,K.hot(o.highlight,{id:'callosum'})?C.coral:C.blueLt,30,H.g(o,0,3))));
      P.leaf(ctx, 'thalamus', 'mark', () => (H.oval(ctx,670,367,68,42,K.hot(o.highlight,{id:'thalamus'})?C.coral:C.teal,H.g(o,1,3),o.t)));
      P.leaf(ctx, 'hypothalamus', 'mark', () => (H.oval(ctx,603,429,34,25,K.hot(o.highlight,{id:'hypothalamus'})?C.coral:C.blue,H.g(o,2,3),o.t)));
      P.link(ctx, "label", 'label', "callosum", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.callosum[0],y:A.callosum[1],lx:60,ly:165,text:'Corpus callosum',p:H.g(o),t:o.t,labels:o.labels,sub:'Links the hemispheres'}))));
      P.link(ctx, "label", 'label', "thalamus", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.thalamus[0],y:A.thalamus[1],lx:1220,ly:370,text:'Thalamus',p:H.g(o),t:o.t,labels:o.labels,side:'left',sub:'Relay and integration'}))));
      P.link(ctx, "label", 'label', "hypothalamus", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.hypothalamus[0],y:A.hypothalamus[1],lx:60,ly:555,text:'Hypothalamus',p:H.g(o),t:o.t,labels:o.labels,sub:'Homeostasis; hormones'}))));
      P.leaf(ctx, "label-deep-structures-projected-onto-a-side-outline-simplified-locatio", 'label', () => (H.note(ctx,'Deep structures projected onto a side outline; simplified locations.',o)));
    }
    });
  }
  K.register('deepRegions',{draw,anchor:(name,V)=>H.anchor(A[name]||A.thalamus,V)});
})();
