/* EXPLAIN.workingMemory.draw(ctx,V,{p,t,labels,highlight,items,alpha})
   items: up to 3 SHORT strings for an example task; default ['7','2','9'].
   highlight:pfc|parietal. Three items are an example, NOT a capacity claim.
   Active loops are one schematic mechanism, not continuous firing everywhere. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    const B=H.brain(ctx,o,{ox:365,oy:255,s:540});
    const a=F.pt([0.16,0.24],B),b=F.pt([0.68,0.18],B);
    window.EXPLAIN.parts.part(ctx, "pfc-to-parietal", 'edge', () => (H.flow(ctx,[a,[610,295],b],o,0,2)));
    window.EXPLAIN.parts.part(ctx, "parietal-to-pfc", 'edge', () => (H.flow(ctx,[b,[615,450],a],o,1,2,C.tealLt)));
    window.EXPLAIN.parts.part(ctx, "prefrontal-node", 'node', () => (H.node(ctx,a[0],a[1],45,'pfc',o)));
    window.EXPLAIN.parts.part(ctx, "parietal-node", 'node', () => (H.node(ctx,b[0],b[1],45,'parietal',o,1,2,C.blue)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "prefrontal-node", () => (H.cardName(ctx,a,60,305,'Prefrontal cortex',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "parietal-node", () => (H.cardName(ctx,b,1220,305,'Parietal cortex',o,{side:'left'})));
    const items=Array.isArray(o.items)?o.items.slice(0,3):['7','2','9'];
    items.forEach((s,i)=>{ return window.EXPLAIN.parts.part(ctx, 'item-' + (i + 1), 'card', () => {
      const x=500+i*140; window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x-48,125,96,78,C.indigo,H.g(o,i,3))));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx,String(s).slice(0,3),x,178,o,{align:'center',size:42,i,n:3})));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "label-hold-and-use-information-briefly", 'label', () => (H.txt(ctx,'Hold and use information briefly',640,593,o,{align:'center'})));
    window.EXPLAIN.parts.leaf(ctx, "label-frontoparietal-network-simplified-three-items-are-only-an-exampl", 'label', () => (H.note(ctx,'Frontoparietal network, simplified; three items are only an example.',o)));
    H.end(ctx);
  }
  H.register('workingMemory',{draw});
})();
