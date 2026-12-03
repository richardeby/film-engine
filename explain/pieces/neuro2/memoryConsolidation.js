/* EXPLAIN.memoryConsolidation.draw(ctx,V,{p,t,labels,highlight,strength,alpha})
   strength:0..1 cortical-link strengthening (default .7), independent of p.
   highlight:hippocampus|cortex. Repeated reciprocal reactivation, not a literal
   transfer or deletion of a memory. Systems consolidation schematic. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    const s=F.clamp(H.num(o.strength,0.7));
    const cortex=[[790,240],[1085,270],[1010,485],[765,470]];
    for(let i=0;i<cortex.length;i++) {
      const a=cortex[i],b=cortex[(i+1)%cortex.length];
      window.EXPLAIN.parts.part(ctx, 'cortical-link-' + (i + 1), 'edge', () => (H.line(ctx,[a,b],F.mixHex(C.blue,C.tealLt,s),3+8*s,H.g(o,i,4))));
      window.EXPLAIN.parts.part(ctx, 'hippocampus-to-cortex-' + (i + 1), 'edge', () => (H.flow(ctx,[[330,365],[530,300+i*45],[a[0]-40,a[1]]],o,i,4,C.amber,0.12)));
    }
    window.EXPLAIN.parts.part(ctx, "cortex-to-hippocampus", 'edge', () => (H.flow(ctx,[[748,490],[515,557],[340,405]],o,0,1,C.tealLt,0.12)));
    window.EXPLAIN.parts.leaf(ctx, 'hippocampus', 'edge', () => (H.line(ctx,F.sample([[210,410],[230,350],[280,326],[340,350],[330,390]]),
      H.hot(o,'hippocampus')?C.coral:C.teal,46,H.g(o))));
    cortex.forEach((pt,i)=>window.EXPLAIN.parts.part(ctx, "cortex" + '-' + (i + 1), 'group', () => (H.node(ctx,pt[0],pt[1],38,'cortex',o,i,4,C.blue))));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "hippocampus", () => (H.cardName(ctx,[270,346],60,205,'Hippocampus',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "cortex-2", () => (H.cardName(ctx,[1085,270],1210,155,'Distributed cortex',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-repeated-reactivation", 'label', () => (H.txt(ctx,'Repeated reactivation',65,605,o,{color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "label-cortical-links-strengthen", 'label', () => (H.txt(ctx,'Cortical links strengthen',735,605,o,{color:C.tealLt})));
    window.EXPLAIN.parts.leaf(ctx, "label-systems-consolidation-simplified-no-single-memory-is-physically-", 'label', () => (H.note(ctx,'Systems consolidation, simplified; no single memory is physically moved.',o)));
    H.end(ctx);
  }
  H.register('memoryConsolidation',{draw});
})();
