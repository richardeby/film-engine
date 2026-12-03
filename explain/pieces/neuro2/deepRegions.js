/* EXPLAIN.deepRegions.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'midline' (thalamus/hypothalamus/callosal arch) or 'striatum'.
   highlight:thalamus|hypothalamus|callosum|caudate|putamen.
   Projected schematic; striatum is lateral to the midline, not on this section.
   anchor(name,V) returns pack-space callout targets through V. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const A={thalamus:[670,367],hypothalamus:[603,429],callosum:[667,266],caudate:[598,300],putamen:[663,414]};
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    H.brain(ctx,o,{ox:365,oy:186,s:550});
    if(o.mode==='striatum') {
      const caud=F.sample([[550,367],[556,310],[612,281],[691,296],[749,346],[751,418],[706,463]]);
      window.EXPLAIN.parts.leaf(ctx, 'caudate', 'edge', () => (H.line(ctx,caud,H.hot(o,'caudate')?C.coral:C.tealLt,24,H.g(o))));
      window.EXPLAIN.parts.leaf(ctx, 'putamen', 'mark', () => (H.oval(ctx,663,414,53,75,H.hot(o,'putamen')?C.coral:C.blue,H.g(o,1,2),H.t(o))));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "caudate", () => (H.call(ctx,A.caudate,60,190,'Caudate nucleus',o)));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "putamen", () => (H.call(ctx,A.putamen,1220,190,'Putamen',o,{side:'left'})));
      window.EXPLAIN.parts.leaf(ctx, "label-dorsal-striatum", 'label', () => (H.txt(ctx,'Dorsal striatum',640,572,o,{align:'center',color:C.amber})));
      window.EXPLAIN.parts.leaf(ctx, "label-part-of-the-basal-ganglia", 'label', () => (H.txt(ctx,'Part of the basal ganglia',640,617,o,{align:'center'})));
      window.EXPLAIN.parts.leaf(ctx, "label-off-midline-projection-ventral-striatum-and-other-nuclei-omitted", 'label', () => (H.note(ctx,'Off-midline projection; ventral striatum and other nuclei omitted.',o)));
    } else {
      const cc=F.sample([[510,340],[510,290],[566,258],[653,250],[747,272],[785,317],[775,346]]);
      window.EXPLAIN.parts.leaf(ctx, 'callosum', 'edge', () => (H.line(ctx,cc,H.hot(o,'callosum')?C.coral:C.blueLt,30,H.g(o,0,3))));
      window.EXPLAIN.parts.leaf(ctx, 'thalamus', 'mark', () => (H.oval(ctx,670,367,68,42,H.hot(o,'thalamus')?C.coral:C.teal,H.g(o,1,3),H.t(o))));
      window.EXPLAIN.parts.leaf(ctx, 'hypothalamus', 'mark', () => (H.oval(ctx,603,429,34,25,H.hot(o,'hypothalamus')?C.coral:C.blue,H.g(o,2,3),H.t(o))));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "callosum", () => (H.call(ctx,A.callosum,60,165,'Corpus callosum',o,{sub:'Links the hemispheres'})));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "thalamus", () => (H.call(ctx,A.thalamus,1220,370,'Thalamus',o,{side:'left',sub:'Relay and integration'})));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "hypothalamus", () => (H.call(ctx,A.hypothalamus,60,555,'Hypothalamus',o,{sub:'Homeostasis; hormones'})));
      window.EXPLAIN.parts.leaf(ctx, "label-deep-structures-projected-onto-a-side-outline-simplified-locatio", 'label', () => (H.note(ctx,'Deep structures projected onto a side outline; simplified locations.',o)));
    }
    H.end(ctx);
  }
  H.register('deepRegions',{draw,anchor:(name,V)=>H.anchor(A[name]||A.thalamus,V)});
})();
