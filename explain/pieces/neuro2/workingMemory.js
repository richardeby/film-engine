/* EXPLAIN.workingMemory.draw(ctx,V,{p,t,labels,highlight,items,alpha})
   items: up to 3 SHORT strings for an example task; default ['7','2','9'].
   highlight:pfc|parietal. Three items are an example, NOT a capacity claim.
   Active loops are one schematic mechanism, not continuous firing everywhere. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const B=H.brain(ctx,o,{ox:365,oy:255,s:540});
    const a=F.pt([0.16,0.24],B),b=F.pt([0.68,0.18],B);
    P.part(ctx, "pfc-to-parietal", 'edge', () => (H.flow(ctx,[a,[610,295],b],o,0,2)));
    P.part(ctx, "parietal-to-pfc", 'edge', () => (H.flow(ctx,[b,[615,450],a],o,1,2,C.tealLt)));
    P.part(ctx, "prefrontal-node", 'node', () => (H.node(ctx,a[0],a[1],45,'pfc',o)));
    P.part(ctx, "parietal-node", 'node', () => (H.node(ctx,b[0],b[1],45,'parietal',o,1,2,C.blue)));
    P.link(ctx, "label", 'label', "prefrontal-node", () => (H.cardName(ctx,a,60,305,'Prefrontal cortex',o)));
    P.link(ctx, "label", 'label', "parietal-node", () => (H.cardName(ctx,b,1220,305,'Parietal cortex',o,{side:'left'})));
    const items=Array.isArray(o.items)?o.items.slice(0,3):['7','2','9'];
    items.forEach((s,i)=>{ return P.part(ctx, 'item-' + (i + 1), 'card', () => {
      const x=500+i*140; H.box(ctx,x-48,125,96,78,C.indigo,H.g(o,i,3));
      K.scope(ctx,H.labelPart,()=> (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:String(s).slice(0,3),x,y:178,p:H.g(o,i,3),align:'center',size:42,i,n:3}))));
    }); });
    P.leaf(ctx, "label-hold-and-use-information-briefly", 'label', () => (H.txt(ctx,'Hold and use information briefly',640,593,o,{align:'center'})));
    P.leaf(ctx, "label-frontoparietal-network-simplified-three-items-are-only-an-exampl", 'label', () => (H.note(ctx,'Frontoparietal network, simplified; three items are only an example.',o)));
    });
  }
  K.register('workingMemory',{draw});
})();
