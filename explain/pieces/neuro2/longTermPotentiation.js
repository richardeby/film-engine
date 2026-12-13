/* EXPLAIN.longTermPotentiation.draw(ctx,V,{p,t,labels,highlight,strength,induction,alpha})
   strength:0..1 increased AMPA-receptor contribution after induction (default 0).
   induction:0..1 calcium entry during induction only (default 0).
   highlight:ampa|nmda|calcium. One glutamatergic, NMDA-dependent LTP example.
   Identical presynaptic input; stronger postsynaptic response after induction.
   t pulses input; strength is authored state, NOT automatically cumulative. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const s=F.clamp(H.num(o.strength,0)),input=F.mod(o.t*0.5,1);
    P.part(ctx, "presynaptic-terminal", 'region', () => (H.box(ctx,255,190,680,120,C.teal,H.g(o))));
    P.part(ctx, "postsynaptic-cell", 'region', () => (H.box(ctx,255,400,680,150,C.blue,H.g(o,1,3))));
    P.link(ctx, "membrane", 'region', "presynaptic-terminal", () => (H.line(ctx,[[275,310],[915,310]],C.tealLt,5,H.p(o))));
    P.link(ctx, "membrane", 'region', "postsynaptic-cell", () => (H.line(ctx,[[275,400],[915,400]],C.blueLt,5,H.p(o))));
    for(let i=0;i<7;i++) {K.scope(ctx,{id:'vesicle-' + (i + 1),kind:'cell',mode:'link',reference:"presynaptic-terminal"},()=>{

      const x=310+i*93,g=H.g(o,i,7);
      H.oval(ctx,x,251,20,20,C.tealDk,g);
      for(let j=0;j<3;j++)H.oval(ctx,x-8+j*8,250+(j%2)*7,4,4,C.amber,g);
    
});
}
    const receptors=[365,490,615,740,865];
    receptors.forEach((x,i)=>{ return P.link(ctx, 'ampa-' + (i + 1), 'region', "postsynaptic-cell", () => {
      const presence=i<2?1:s, q=H.g(o,i,5)*presence;
      H.box(ctx,x-17,382,34,40,K.hot(o.highlight,{id:'ampa'})?C.coral:C.tealLt,q);
      if(q>0) H.line(ctx,[[x,390],[x,414]],C.ink,6,q);
    }); });
    P.link(ctx, "nmda", 'region', "postsynaptic-cell", () => (H.box(ctx,550,380,35,45,K.hot(o.highlight,{id:'nmda'})?C.coral:C.blueLt,H.g(o))));
    if(H.num(o.induction,0)>0)P.leaf(ctx, 'calcium', 'edge', () => (H.flow(ctx,[[568,343],[568,458]],
      Object.assign({},o,{p:H.p(o)*F.clamp(o.induction)}),0,1,K.hot(o.highlight,{id:'calcium'})?C.coral:C.amber)));
    for(let i=0;i<5;i++) {K.scope(ctx,{id:'glutamate-' + (i + 1),kind:'mark'},()=>{

      const x=355+i*110,y=F.lerp(314,377,F.mod(input+i*0.12,1));
      H.oval(ctx,x,y,5,5,C.amber,H.g(o,i,5));
    
});
}
    H.flow(ctx,[[160,250],[244,250]],o);
    P.fragment(ctx,'postsynaptic-cell/response','region','postsynaptic-cell',()=>{});P.leaf(ctx, "label-same-input", 'label',
      () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:200,y:250,lx:60,ly:145,text:'Same input',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "postsynaptic-cell/ampa-2", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:490,y:400,lx:60,ly:585,text:'AMPA receptors',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "postsynaptic-cell/nmda", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:567,y:401,lx:1210,ly:145,text:H.num(o.induction,0)>0?'Calcium via NMDA':'NMDA receptor',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.link(ctx, "label", 'label', "postsynaptic-cell/response", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:564,y:522-(16+s*30),lx:1210,ly:585,text:s>0.5?'Greater response':'Baseline response',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    // Qualitative EPSP glyph: same time support, increased amplitude, not a current channel.
    const pts=Array.from({length:80},(_,i)=>[315+i*7,522-(16+s*30)*F.bump(i/79,0.45,0.32)]);
    P.fragment(ctx, "postsynaptic-cell/response", 'region', "postsynaptic-cell", () => (H.line(ctx,pts,C.amber,4,H.p(o))));
    P.leaf(ctx, "label-hebb-paraphrased-cells-that-fire-together-wire-together", 'label', () => (H.note(ctx,'Hebb, paraphrased: "Cells that fire together wire together."',o,641)));
    P.leaf(ctx, "label-nmda-activation-needs-glutamate-plus-depolarization-simplified", 'label', () => (H.note(ctx,'NMDA activation needs glutamate plus depolarization; simplified.',o)));
    });
  }
  K.register('longTermPotentiation',{draw});
})();
