/* EXPLAIN.fusion.draw(ctx,V,{u:0..1,p,t,labels,highlight:'core'|'helium',alpha}).
   Sun / proton-proton-chain NET view, not a four-body collision. Four protons
   yield one He4 nucleus + two positrons + two electron neutrinos + energy.
   Intermediate deuterium/He3 steps, photon transport and annihilation omitted.
   u defaults to t/5 clamped; this is a state reveal, not a physical timescale. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  const net={inputProtons:4,outputA:4,outputZ:2,positrons:2,neutrinos:2};
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const u=K.unit(o.u,F.seg(o.t,0,5));
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'The Sun · hydrogen fusion in the core',o)));
    H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,255,355,210,C.amber,0.3*window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
    H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,255,355,150,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.amber)));H.reference(ctx, 'core', 'region', () => (H.disc(ctx,255,355,64,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),H.hot(o,'core')?C.coral:C.amberCore)));
    H.reference(ctx, "call", 'label', () => (H.call(ctx,o,255,355,80,565,'core')));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[395,290],[490,225]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,3,[8,8])));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[395,420],[490,515]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,3,[8,8])));
    H.leaf(ctx, "box", 'region', () => (H.box(ctx,480,188,745,380,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.navy,C.dusk)));
    [[560,305],[650,305],[560,400],[650,400]].forEach((q,i)=>H.scope(ctx, "inset/proton-" + i, 'region', () => (H.disc(ctx,q[0],q[1],29,window.EXPLAIN.parts.progress(H.part(o,i,4)),C.teal,'p',36))));
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[706,353],[860,353]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.amber)));
    {H.leaf(ctx, "many steps", 'label', () => ((o.labels && H.text(ctx,'many steps',785,295,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'}))));H.leaf(ctx, "4 protons", 'label', () => (H.text(ctx,'4 protons',605,493,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));}
    H.scope(ctx, "nucleus", 'group', () => (EX.nucleus.draw(ctx,{ox:1030,oy:345,s:1},{A:4,Z:2,r:73,p:window.EXPLAIN.parts.progress(H.part(o,2,3))*u,t:o.t,labels:false,highlight:H.hot(o,'helium'),values:false})));
    {H.leaf(ctx, "helium-4", 'label', () => (H.text(ctx,'helium-4',1030,475,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*u,{align:'center'})));H.leaf(ctx, "2p + 2n", 'label', () => (H.text(ctx,'2p + 2n',1030,521,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*u,{align:'center',color:C.textDim})));}
    if(u>0)H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,1030,345,115,C.amber,0.18*u*window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
    H.leaf(ctx, "Net: 4p → ⁴He + 2e⁺ + 2νₑ + energy", 'label', () => (H.text(ctx,'Net: 4p → ⁴He + 2e⁺ + 2νₑ + energy',640,624,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',size:39})));
    H.leaf(ctx, "Simplified net process; not a single four-proton collision.", 'label', () => (H.note(ctx,'Simplified net process; not a single four-proton collision.',o)));
  });}K.register('fusion',{draw,net});
})();
