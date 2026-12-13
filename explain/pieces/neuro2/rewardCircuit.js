/* EXPLAIN.rewardCircuit.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:vta|nac|pfc. Selected mesocorticolimbic connections.
   VTA dopamine goes to BOTH NAc and PFC. PFC glutamatergic input goes to NAc.
   NAc -> ventral pallidum/thalamus -> PFC is an indirect, dashed route.
   The arrows do not claim that reward is a serial VTA -> NAc -> PFC wire. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    P.part(ctx, "vta-to-pfc", 'edge', () => (H.flow(ctx,[[269,360],[440,233],[725,225]],o,0,3)));
    P.part(ctx, "vta-to-nac", 'edge', () => (H.flow(ctx,[[264,390],[440,470],[725,482]],o,1,3)));
    P.part(ctx, "pfc-to-nac", 'edge', () => (H.flow(ctx,[[810,278],[810,410]],o,2,3,C.tealLt)));
    P.part(ctx, 'vta', 'node', () => (H.node(ctx,200,375,68,'vta',o)));
    P.part(ctx, 'pfc', 'node', () => (H.node(ctx,810,225,75,'pfc',o,1,3,C.blue)));
    P.part(ctx, 'nac', 'node', () => (H.node(ctx,810,482,75,'nac',o,2,3,C.blue)));
    P.link(ctx, "label", 'label', "vta", () => (H.cardName(ctx,[200,375],60,165,'VTA',o,{sub:'Dopamine source'})));
    P.link(ctx, "label", 'label', "pfc", () => (H.cardName(ctx,[810,225],1210,160,'Prefrontal cortex',o,{side:'left'})));
    P.link(ctx, "label", 'label', "nac", () => (H.cardName(ctx,[810,482],1210,570,'Nucleus accumbens',o,{side:'left'})));
    [
      {id:"label-dopamine",text:'Dopamine',x:447,y:340,color:C.amber},
      {id:"label-glutamate",text:'Glutamate',x:870,y:360,color:C.tealLt}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,p:H.g(o),...caption}))));
    P.part(ctx, "indirect-return", 'edge', () => (F.arrow(ctx,[[887,482],[1170,452],[1170,256],[895,225]],F.ease.out(H.g(o,2,3)),
      {color:C.blueLt,width:3,dash:[8,8],smooth:false,head:10})));
    P.leaf(ctx, "label-indirect-loop", 'label', () => (H.txt(ctx,'Indirect loop',60,553,o,{color:C.blueLt})));
    P.leaf(ctx, "label-via-ventral-pallidum-and-thalamus", 'label', () => (H.txt(ctx,'Via ventral pallidum and thalamus',60,605,o,{color:C.textDim,weight:400})));
    P.leaf(ctx, "label-selected-connections-reward-and-motivation-use-wider-circuits", 'label', () => (H.note(ctx,'Selected connections; reward and motivation use wider circuits.',o)));
    });
  }
  K.register('rewardCircuit',{draw});
})();
