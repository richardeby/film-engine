/* EXPLAIN.hearingPathway.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:cochlea|brainstem|mgn|cortex. One ear -> ipsilateral cochlear
   nucleus -> bilateral ascending relays -> inferior colliculi -> MGN ->
   auditory cortices. Superior olive/lateral lemniscus omitted, NOT a direct
   two-neuron circuit. Diagram positions express connectivity, not anatomy. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.part(ctx, "brainstem", 'group', () => (H.box(ctx,385,250,390,310,F.rgba(C.tealDk,0.32),H.g(o))));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "brainstem", () => (H.txt(ctx,'Brainstem',415,293,o,{color:C.textDim})));
    const spiral=[]; for(let i=0;i<=120;i++){ const a=i/120*F.TAU*2.6+F.TAU*0.4,r=8+i/120*58;spiral.push([180+r*Math.cos(a),480+r*Math.sin(a)]); }
    window.EXPLAIN.parts.leaf(ctx, 'cochlea', 'edge', () => (H.line(ctx,spiral,H.hot(o,'cochlea')?C.coral:C.tealLt,9,H.g(o))));
    window.EXPLAIN.parts.part(ctx, "auditory-nerve", 'edge', () => (H.flow(ctx,[[246,480],[300,500],[411,500]],o,0,4)));
    window.EXPLAIN.parts.link(ctx, "cochlear-nucleus", 'node', "brainstem", () => (H.node(ctx,450,500,31,'brainstem',o)));
    [340,500].forEach((y,i)=>{ return window.EXPLAIN.parts.part(ctx, i ? 'right-pathway' : 'left-pathway', 'group', () => {
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[481,500],[570,465-i*40],[667,y]],o,i+1,4)));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[733,y],[876,y]],o,i+2,4)));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[937,y],[1098,y]],o,i+2,4)));
      window.EXPLAIN.parts.link(ctx, i ? 'right-colliculus' : 'left-colliculus', 'node', "brainstem", () => (H.node(ctx,700,y,31,'brainstem',o,i,2)));
      window.EXPLAIN.parts.part(ctx, 'mgn', 'node', () => (H.node(ctx,907,y,29,'mgn',o,i,2,C.blue)));
      window.EXPLAIN.parts.part(ctx, 'cortex', 'node', () => (H.node(ctx,1135,y,35,'cortex',o,i,2,C.blue)));
    }); });
    window.EXPLAIN.parts.link(ctx, "label", 'label', "cochlea", () => (H.cardName(ctx,[180,480],60,607,'Cochlea',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "auditory-nerve", () => (H.call(ctx,[322,500],60,350,'Auditory nerve',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "brainstem/cochlear-nucleus", () => (H.cardName(ctx,[450,500],405,607,'Cochlear nucleus',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "brainstem/left-colliculus", () => (H.cardName(ctx,[700,340],415,160,'Inferior colliculi',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "left-pathway/mgn", () => (H.cardName(ctx,[907,340],1210,160,'MGN',o,{side:'left',sub:'Medial geniculate',nameSub:true})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "right-pathway/cortex", () => (H.cardName(ctx,[1135,500],1210,607,'Auditory cortex',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-one-ear-feeds-both-sides-selected-relays-positions-are-schematic", 'label', () => (H.note(ctx,'One ear feeds both sides. Selected relays; positions are schematic.',o)));
    H.end(ctx);
  }
  H.register('hearingPathway',{draw});
})();
