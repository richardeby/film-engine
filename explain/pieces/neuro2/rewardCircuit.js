/* EXPLAIN.rewardCircuit.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:vta|nac|pfc. Selected mesocorticolimbic connections.
   VTA dopamine goes to BOTH NAc and PFC. PFC glutamatergic input goes to NAc.
   NAc -> ventral pallidum/thalamus -> PFC is an indirect, dashed route.
   The arrows do not claim that reward is a serial VTA -> NAc -> PFC wire. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    window.EXPLAIN.parts.part(ctx, "vta-to-pfc", 'edge', () => (H.flow(ctx,[[269,360],[440,233],[725,225]],o,0,3)));
    window.EXPLAIN.parts.part(ctx, "vta-to-nac", 'edge', () => (H.flow(ctx,[[264,390],[440,470],[725,482]],o,1,3)));
    window.EXPLAIN.parts.part(ctx, "pfc-to-nac", 'edge', () => (H.flow(ctx,[[810,278],[810,410]],o,2,3,C.tealLt)));
    window.EXPLAIN.parts.part(ctx, 'vta', 'node', () => (H.node(ctx,200,375,68,'vta',o)));
    window.EXPLAIN.parts.part(ctx, 'pfc', 'node', () => (H.node(ctx,810,225,75,'pfc',o,1,3,C.blue)));
    window.EXPLAIN.parts.part(ctx, 'nac', 'node', () => (H.node(ctx,810,482,75,'nac',o,2,3,C.blue)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "vta", () => (H.cardName(ctx,[200,375],60,165,'VTA',o,{sub:'Dopamine source'})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "pfc", () => (H.cardName(ctx,[810,225],1210,160,'Prefrontal cortex',o,{side:'left'})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "nac", () => (H.cardName(ctx,[810,482],1210,570,'Nucleus accumbens',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-dopamine", 'label', () => (H.content(ctx,'Dopamine',447,340,o,{color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "label-glutamate", 'label', () => (H.content(ctx,'Glutamate',870,360,o,{color:C.tealLt})));
    window.EXPLAIN.parts.part(ctx, "indirect-return", 'edge', () => (F.arrow(ctx,[[887,482],[1170,452],[1170,256],[895,225]],F.ease.out(H.g(o,2,3)),
      {color:C.blueLt,width:3,dash:[8,8],smooth:false,head:10})));
    window.EXPLAIN.parts.leaf(ctx, "label-indirect-loop", 'label', () => (H.txt(ctx,'Indirect loop',60,553,o,{color:C.blueLt})));
    window.EXPLAIN.parts.leaf(ctx, "label-via-ventral-pallidum-and-thalamus", 'label', () => (H.txt(ctx,'Via ventral pallidum and thalamus',60,605,o,{color:C.textDim,weight:400})));
    window.EXPLAIN.parts.leaf(ctx, "label-selected-connections-reward-and-motivation-use-wider-circuits", 'label', () => (H.note(ctx,'Selected connections; reward and motivation use wider circuits.',o)));
    H.end(ctx);
  }
  H.register('rewardCircuit',{draw});
})();
