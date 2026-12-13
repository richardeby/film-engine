/* EXPLAIN.hearingPathway.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:cochlea|brainstem|mgn|cortex. One ear -> ipsilateral cochlear
   nucleus -> bilateral ascending relays -> inferior colliculi -> MGN ->
   auditory cortices. Superior olive/lateral lemniscus omitted, NOT a direct
   two-neuron circuit. Diagram positions express connectivity, not anatomy. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    P.part(ctx, "brainstem", 'group', () => (H.box(ctx,385,250,390,310,F.rgba(C.tealDk,0.32),H.g(o))));
    P.link(ctx, "label", 'label', "brainstem", () => (H.txt(ctx,'Brainstem',415,293,o,{color:C.textDim})));
    const spiral=[]; for(let i=0;i<=120;i++){ const a=i/120*F.TAU*2.6+F.TAU*0.4,r=8+i/120*58;spiral.push([180+r*Math.cos(a),480+r*Math.sin(a)]); }
    P.leaf(ctx, 'cochlea', 'edge', () => (H.line(ctx,spiral,K.hot(o.highlight,{id:'cochlea'})?C.coral:C.tealLt,9,H.g(o))));
    P.part(ctx, "auditory-nerve", 'edge', () => (H.flow(ctx,[[246,480],[300,500],[411,500]],o,0,4)));
    P.link(ctx, "cochlear-nucleus", 'node', "brainstem", () => (H.node(ctx,450,500,31,'brainstem',o)));
    [340,500].forEach((y,i)=>{ return P.part(ctx, i ? 'right-pathway' : 'left-pathway', 'group', () => {
      H.flow(ctx,[[481,500],[570,465-i*40],[667,y]],o,i+1,4);
      H.flow(ctx,[[733,y],[876,y]],o,i+2,4);
      H.flow(ctx,[[937,y],[1098,y]],o,i+2,4);
      P.link(ctx, i ? 'right-colliculus' : 'left-colliculus', 'node', "brainstem", () => (H.node(ctx,700,y,31,'brainstem',o,i,2)));
      P.part(ctx, 'mgn', 'node', () => (H.node(ctx,907,y,29,'mgn',o,i,2,C.blue)));
      P.part(ctx, 'cortex', 'node', () => (H.node(ctx,1135,y,35,'cortex',o,i,2,C.blue)));
    }); });
    P.link(ctx, "label", 'label', "cochlea", () => (H.cardName(ctx,[180,480],60,607,'Cochlea',o)));
    P.link(ctx, "label", 'label', "auditory-nerve", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:322,y:500,lx:60,ly:350,text:'Auditory nerve',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "brainstem/cochlear-nucleus", () => (H.cardName(ctx,[450,500],405,607,'Cochlear nucleus',o)));
    P.link(ctx, "label", 'label', "brainstem/left-colliculus", () => (H.cardName(ctx,[700,340],415,160,'Inferior colliculi',o)));
    P.link(ctx, "label", 'label', "left-pathway/mgn", () => (H.cardName(ctx,[907,340],1210,160,'MGN',o,{side:'left',sub:'Medial geniculate',nameSub:true})));
    P.link(ctx, "label", 'label', "right-pathway/cortex", () => (H.cardName(ctx,[1135,500],1210,607,'Auditory cortex',o,{side:'left'})));
    P.leaf(ctx, "label-one-ear-feeds-both-sides-selected-relays-positions-are-schematic", 'label', () => (H.note(ctx,'One ear feeds both sides. Selected relays; positions are schematic.',o)));
    });
  }
  K.register('hearingPathway',{draw});
})();
