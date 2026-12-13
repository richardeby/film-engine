/* EXPLAIN.lithiumIon.draw(ctx,V,{mode:'discharge'|'charge',p,t,labels,
   highlight:'ions'|'electrons'|'separator',alpha}). Graphite/metal-oxide Li-ion
   schematic: Li+ crosses electrolyte/separator, e− takes external circuit.
   Charge reverses BOTH routes; negative/positive electrode labels stay fixed.
   No Li-metal plating, exact composition, capacity or voltage is depicted. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.chem2,C=window.FLAT.C,K=EX.kit;
  function draw(ctx,V,raw={}){H.panel(ctx,V,{...raw,p:1,t:16},o=>{
    const clock=K.number(raw.t,{min:0,max:16});
    const charge=o.mode==='charge';
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,charge?'Lithium-ion · charging':'Lithium-ion · discharging',o)));
    H.reference(ctx, "negative", 'region', () => (H.box(ctx,95,292,350,270,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.tealDk,C.teal)));H.reference(ctx, "positive", 'region', () => (H.box(ctx,835,292,350,270,window.EXPLAIN.parts.progress(H.part(o,1,2)),C.indigo,C.blue)));
    for(let j=0;j<5;j++){const y=325+j*47;H.reference(ctx, "negative/layer-" + j, 'edge', () => (H.line(ctx,[[125,y],[415,y]],window.EXPLAIN.parts.progress(H.part(o,j,5)),C.tealLt,5)));H.reference(ctx, "positive/layer-" + j, 'edge', () => (H.line(ctx,[[865,y],[1155,y]],window.EXPLAIN.parts.progress(H.part(o,j,5)),C.blueLt,5)));}
    H.reference(ctx, "electrolyte", 'region', () => (H.box(ctx,478,292,323,270,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.navy,C.dusk)));
    H.reference(ctx, "electrolyte/separator", 'region', () => (H.box(ctx,611,292,58,270,window.EXPLAIN.parts.progress(H.part(o,1,3)),C.dusk,C.blueLt)));
    for(let j=0;j<7;j++)H.reference(ctx, "electrolyte/separator/pore-" + j, 'edge', () => (H.line(ctx,[[625,312+j*35],[655,312+j*35]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.navy,5)));
    // Visible ions have their own circuit; no free electrons in the electrolyte.
    H.reference(ctx, 'ions', 'edge', () => (H.flow(ctx,[[388,450],[890,450]],o,'ions',charge,C.tealLt)));
    H.reference(ctx, "ions/label", 'label', () => (H.text(ctx,'Li⁺',540,423,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{color:C.tealLt})));
    H.reference(ctx, 'electrons', 'edge', () => (H.flow(ctx,[[270,292],[270,175],[1010,175],[1010,292]],o,'electrons',charge)));
    H.reference(ctx, "load", 'region', () => (H.box(ctx,498,144,284,62,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.ink,C.amber)));
    H.reference(ctx, "load/label", 'label', () => (H.text(ctx,charge?'power source':'electrical load',640,187,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));
    H.reference(ctx, 'electrons', 'label', () => (H.call(ctx,o,400,175,370,115,charge?'e⁻ ← through charger':'e⁻ → through load',undefined,'right','electrons')));
    H.reference(ctx, 'separator', 'label', () => (H.call(ctx,o,640,335,525,253,'separator',undefined,'right','separator')));
    if(o.labels){H.reference(ctx, "negative/label", 'label', () => (H.text(ctx,'negative · graphite',85,615,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));H.reference(ctx, "positive/label", 'label', () => (H.text(ctx,'positive · metal oxide',815,615,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));H.reference(ctx, "electrolyte/label", 'label', () => (H.text(ctx,'electrolyte',640,610,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',color:C.textDim})));}
    // The original route marks are stationary; one shared carrier explains each route.
    for(const start of [1,8]){
      const ionPath=charge?[[890,450],[388,450]]:[[388,450],[890,450]];
      const wire=charge?[[1010,292],[1010,175],[806,175]]:[[270,292],[270,175],[474,175]];
      const exit=charge?[[474,175],[270,175],[270,292]]:[[806,175],[1010,175],[1010,292]];
      EX.motion.mover(ctx,clock,{start,end:start+2.2,path:ionPath});
      EX.motion.arrival(ctx,window.FLAT.seg(clock,start+2.2,start+2.8),{x:charge?95:835,y:292,w:350,h:270});
      EX.motion.mover(ctx,clock,{start:start+2.8,end:start+4,path:wire});
      EX.motion.arrival(ctx,window.FLAT.seg(clock,start+4,start+4.8),{x:498,y:144,w:284,h:62});
      EX.motion.mover(ctx,clock,{start:start+4.8,end:start+6,path:exit});
      EX.motion.arrival(ctx,window.FLAT.seg(clock,start+6,start+6.7),{x:charge?95:835,y:292,w:350,h:270});
    }
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,charge?'Charging reverses Li⁺ and electron flow. Simplified host layers.':'Li⁺ moves between hosts; electrons power the load. Schematic.',o)));
  });}K.register('lithiumIon',{draw});
})();
