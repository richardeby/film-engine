/* EXPLAIN.refraction.draw(ctx,V,o): plane boundary, incidence from above.
   n1:1, n2:1.5, angle:40 degrees FROM NORMAL; indices positive; thetaT by Snell.
   solve(o) -> thetaI,thetaT (null for TIR),tir,critical (null if n1<=n2),n1,n2.
   p,t,labels,highlight:'incident'|'transmitted'|'normal',alpha.
   Includes TIR and a faint partial reflection otherwise; no Fresnel intensities. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function solve(o={}){
    const n1=H.range(o.n1,1,1,3),n2=H.range(o.n2,1.5,1,3),thetaI=H.range(o.angle,40,0,80)*Math.PI/180;
    const ratio=n1*Math.sin(thetaI)/n2,tir=ratio>1;
    return {n1,n2,thetaI,thetaT:tir?null:Math.asin(F.clamp(ratio,-1,1)),tir,critical:n1>n2?Math.asin(n2/n1):null};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=solve(o),x=525,y=350;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s.tir?'Total internal reflection':'Refraction: Snell’s law','n₁ sin θ₁ = n₂ sin θ₂ • angles from the normal',o)));
    H.part(ctx,o,0,3,450,395,()=>{
      H.reference(ctx, "medium", 'region', () => (H.box(ctx,65,y,745,265,F.rgba(C.blue,0.22),12)));H.reference(ctx, "boundary", 'edge', () => (H.line(ctx,[[65,y],[810,y]],C.blueLt,3)));
      H.reference(ctx, "normal", 'edge', () => (H.line(ctx,[[x,155],[x,610]],C.textDim,2,[5,7])));
      const src=[x-195*Math.sin(s.thetaI),y-195*Math.cos(s.thetaI)];
      H.reference(ctx, 'incident', 'edge', () => (H.arrow(ctx,src,[x,y],H.color(o,'incident',C.amber),window.EXPLAIN.parts.progress(H.p(o,1,3)))));
      const ref=[x+195*Math.sin(s.thetaI),y-195*Math.cos(s.thetaI)];
      ctx.save();ctx.globalAlpha*=s.tir?1:0.35;
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[x,y],ref,C.coral,window.EXPLAIN.parts.progress(H.p(o,2,3)))));ctx.restore();
      if(!s.tir)H.reference(ctx, 'transmitted', 'edge', () => (H.arrow(ctx,[x,y],[x+250*Math.sin(s.thetaT),y+250*Math.cos(s.thetaT)],H.color(o,'transmitted',C.tealLt),window.EXPLAIN.parts.progress(H.p(o,2,3)))));
      ctx.beginPath();ctx.arc(x,y,60,-Math.PI/2-s.thetaI,-Math.PI/2);ctx.strokeStyle=C.amber;ctx.lineWidth=3;H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      if(!s.tir){ctx.beginPath();ctx.arc(x,y,75,Math.PI/2-s.thetaT,Math.PI/2);ctx.strokeStyle=C.tealLt;H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));}
    });
    H.leaf(ctx, "text", 'label', () => (H.content(ctx,`n₁ = ${H.fmt(s.n1,2)}`,85,240,o)));H.leaf(ctx, "text", 'label', () => (H.content(ctx,`n₂ = ${H.fmt(s.n2,2)}`,85,545,o)));
    H.reference(ctx, 'normal', 'label', () => (H.call(ctx,o,'normal',x,180,840,185,{color:C.textDim,name:'normal'})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`θ₁ = ${H.fmt(s.thetaI*180/Math.PI)}°`,880,295,o,{color:C.amber})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,s.tir?'No transmitted ray':`θ₂ = ${H.fmt(s.thetaT*180/Math.PI)}°`,880,370,o,{color:C.tealLt})));
    if(s.critical!==null)H.leaf(ctx, "text", 'label', () => (H.text(ctx,`θc = ${H.fmt(s.critical*180/Math.PI)}°`,880,450,o)));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,s.tir?'θ₁ > θc':'Frequency unchanged',880,530,o)));
    H.leaf(ctx, "Transparent media • ray brightness does not encode intensity.", 'label', () => (H.note(ctx,'Transparent media • ray brightness does not encode intensity.',o)));
  });}
  H.register('refraction',{draw,solve});
})();
