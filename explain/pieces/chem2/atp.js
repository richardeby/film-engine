/* EXPLAIN.atp.draw(ctx,V,{u:0..1,p,t,labels,highlight:'terminal'|'energy',alpha}).
   u defaults to clamp((t-1)/4): terminal phosphate separates. ATP/ADP/Pi are
   biochemical shorthand, charges/protons omitted; this is not a mechanism.
   The amber energy arrow represents the NET hydrolysis free-energy change. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const u=F.ease.inOut(K.unit(o.u,F.seg(o.t,1,5))),y=323;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'ATP hydrolysis · ATP + H₂O → ADP + Pᵢ',o)));
    H.reference(ctx, "adenosine", 'region', () => (H.box(ctx,70,y-65,285,130,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.tealDk,C.teal)));
    {H.reference(ctx, "adenosine/name", 'label', () => (H.text(ctx,'adenosine',212,y-7,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));H.reference(ctx, "adenosine/composition", 'label', () => (H.text(ctx,'base + sugar',212,y+38,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',color:C.textDim})));}
    const xs=[465,645,F.lerp(825,1065,u)];
    H.reference(ctx, "adenosine/link", 'edge', () => (H.line(ctx,[[355,y],[423,y]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,5)));H.reference(ctx, "phosphate-link", 'edge', () => (H.line(ctx,[[507,y],[603,y]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,5)));
    if(u<1){ctx.save();ctx.globalAlpha*=1-u;H.reference(ctx, "terminal/link", 'edge', () => (H.line(ctx,[[687,y],[xs[2]-42,y]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,5)));ctx.restore();}
    xs.forEach((x,i)=>H.scope(ctx, i === 2 ? "terminal" : "phosphate-" + (i+1), 'region', () => (H.disc(ctx,x,y,43,window.EXPLAIN.parts.progress(H.part(o,i,3)),i===2&&H.hot(o,'terminal')?C.coral:C.blue,'P',40))));
    H.reference(ctx, "phosphates", 'label', () => (H.call(ctx,o,645,y+43,425,460,u>0.5?'ADP · two phosphates':'ATP · three phosphates')));
    H.reference(ctx, 'terminal', 'label', () => (H.call(ctx,o,xs[2],y-43,905,205,u>0.5?'Pᵢ · phosphate':'terminal phosphate',undefined,'right','terminal')));
    if(u>0){H.reference(ctx, 'energy', 'edge', () => (H.flow(ctx,[[1030,390],[1030,493],[1130,493]],Object.assign({},o,{p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*u}),'energy')));if(o.labels)H.reference(ctx, "energy/label", 'label', () => (H.text(ctx,'net energy',980,550,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*u,{align:'center',color:C.amber})));}
    H.leaf(ctx, "Hydrolysis can drive coupled cellular work.", 'label', () => (H.note(ctx,'Hydrolysis can drive coupled cellular work.',o,620)));
    H.leaf(ctx, "Simplified: charges omitted; bond breaking alone costs energy.", 'label', () => (H.note(ctx,'Simplified: charges omitted; bond breaking alone costs energy.',o)));
  });}K.register('atp',{draw});
})();
