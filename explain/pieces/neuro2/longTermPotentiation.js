/* EXPLAIN.longTermPotentiation.draw(ctx,V,{p,t,labels,highlight,strength,induction,alpha})
   strength:0..1 increased AMPA-receptor contribution after induction (default 0).
   induction:0..1 calcium entry during induction only (default 0).
   highlight:ampa|nmda|calcium. One glutamatergic, NMDA-dependent LTP example.
   Identical presynaptic input; stronger postsynaptic response after induction.
   t pulses input; strength is authored state, NOT automatically cumulative. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    const s=F.clamp(H.num(o.strength,0)),input=F.mod(H.t(o)*0.5,1);
    window.EXPLAIN.parts.part(ctx, "presynaptic-terminal", 'region', () => (H.box(ctx,255,190,680,120,C.teal,H.g(o))));
    window.EXPLAIN.parts.part(ctx, "postsynaptic-cell", 'region', () => (H.box(ctx,255,400,680,150,C.blue,H.g(o,1,3))));
    window.EXPLAIN.parts.link(ctx, "membrane", 'region', "presynaptic-terminal", () => (H.line(ctx,[[275,310],[915,310]],C.tealLt,5,H.p(o))));
    window.EXPLAIN.parts.link(ctx, "membrane", 'region', "postsynaptic-cell", () => (H.line(ctx,[[275,400],[915,400]],C.blueLt,5,H.p(o))));
    for(let i=0;i<7;i++) {const _scopeA941 = window.EXPLAIN.parts.begin(ctx, 'vesicle-' + (i + 1), 'cell', undefined, "presynaptic-terminal"); try {

      const x=310+i*93,g=H.g(o,i,7);
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,251,20,20,C.tealDk,g)));
      for(let j=0;j<3;j++)window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x-8+j*8,250+(j%2)*7,4,4,C.amber,g)));
    
} finally { window.EXPLAIN.parts.end(_scopeA941); }
}
    const receptors=[365,490,615,740,865];
    receptors.forEach((x,i)=>{ return window.EXPLAIN.parts.link(ctx, 'ampa-' + (i + 1), 'region', "postsynaptic-cell", () => {
      const presence=i<2?1:s, q=H.g(o,i,5)*presence;
      window.EXPLAIN.parts.leaf(ctx, 'ampa', 'mark', () => (H.box(ctx,x-17,382,34,40,H.hot(o,'ampa')?C.coral:C.tealLt,q)));
      if(q>0) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,390],[x,414]],C.ink,6,q)));
    }); });
    window.EXPLAIN.parts.link(ctx, "nmda", 'region', "postsynaptic-cell", () => (H.box(ctx,550,380,35,45,H.hot(o,'nmda')?C.coral:C.blueLt,H.g(o))));
    if(H.num(o.induction,0)>0)window.EXPLAIN.parts.leaf(ctx, 'calcium', 'edge', () => (H.flow(ctx,[[568,343],[568,458]],
      Object.assign({},o,{p:H.p(o)*F.clamp(o.induction)}),0,1,H.hot(o,'calcium')?C.coral:C.amber)));
    for(let i=0;i<5;i++) {const _scopeA1617 = window.EXPLAIN.parts.begin(ctx, 'glutamate-' + (i + 1), 'mark', undefined); try {

      const x=355+i*110,y=F.lerp(314,377,F.mod(input+i*0.12,1));
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,y,5,5,C.amber,H.g(o,i,5))));
    
} finally { window.EXPLAIN.parts.end(_scopeA1617); }
}
    window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[160,250],[244,250]],o)));
    window.EXPLAIN.parts.fragment(ctx,'postsynaptic-cell/response','region','postsynaptic-cell',()=>{});window.EXPLAIN.parts.leaf(ctx, "label-same-input", 'label', () => (H.call(ctx,[200,250],60,145,'Same input',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "postsynaptic-cell/ampa-2", () => (H.call(ctx,[490,400],60,585,'AMPA receptors',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "postsynaptic-cell/nmda", () => (H.call(ctx,[567,401],1210,145,H.num(o.induction,0)>0?'Calcium via NMDA':'NMDA receptor',o,{side:'left'})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "postsynaptic-cell/response", () => (H.call(ctx,[564,522-(16+s*30)],1210,585,s>0.5?'Greater response':'Baseline response',o,{side:'left'})));
    // Qualitative EPSP glyph: same time support, increased amplitude, not a current channel.
    const pts=Array.from({length:80},(_,i)=>[315+i*7,522-(16+s*30)*F.bump(i/79,0.45,0.32)]);
    window.EXPLAIN.parts.fragment(ctx, "postsynaptic-cell/response", 'region', "postsynaptic-cell", () => (H.line(ctx,pts,C.amber,4,H.p(o))));
    window.EXPLAIN.parts.leaf(ctx, "label-hebb-paraphrased-cells-that-fire-together-wire-together", 'label', () => (H.note(ctx,'Hebb, paraphrased: "Cells that fire together wire together."',o,641)));
    window.EXPLAIN.parts.leaf(ctx, "label-nmda-activation-needs-glutamate-plus-depolarization-simplified", 'label', () => (H.note(ctx,'NMDA activation needs glutamate plus depolarization; simplified.',o)));
    H.end(ctx);
  }
  H.register('longTermPotentiation',{draw});
})();
