/* EXPLAIN.refraction.draw(ctx,V,o): plane boundary, incidence from above.
   n1:1, n2:1.5, angle:40 degrees FROM NORMAL; indices positive; thetaT by Snell.
   solve(o) -> thetaI,thetaT (null for TIR),tir,critical (null if n1<=n2),n1,n2.
   p,t,labels,highlight:'incident'|'transmitted'|'normal',alpha.
   Includes TIR and a faint partial reflection otherwise; no Fresnel intensities. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function solve(o={}){
    const n1=K.number(o.n1,O.n34),n2=K.number(o.n2,O.n35),thetaI=K.number(o.angle,O.n36)*Math.PI/180;
    const ratio=n1*Math.sin(thetaI)/n2,tir=ratio>1;
    return {n1,n2,thetaI,thetaT:tir?null:Math.asin(F.clamp(ratio,-1,1)),tir,critical:n1>n2?Math.asin(n2/n1):null};
  }
  function draw(ctx,V,o={}){const clock=K.unit(o.p)*16;o=K.state({...o,p:1});K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:o.alpha<=0},()=>{
    const s=solve(o),x=525,y=350;
    K.scope(ctx,O.heading,() => (H.title(ctx,s.tir?'Total internal reflection':'Refraction: Snell’s law','n₁ sin θ₁ = n₂ sin θ₂ • angles from the normal',o)));
    H.part(ctx,o,0,3,450,395,()=>{
      K.scope(ctx,{...O.ref,id:"medium"},()=>H.box(ctx,65,y,745,265,F.rgba(C.blue,0.22),12));K.scope(ctx,{...O.route,id:"boundary"},()=>H.line(ctx,[[65,y],[810,y]],C.blueLt,3));
      K.scope(ctx,{...O.route,id:"normal"},()=>H.line(ctx,[[x,155],[x,610]],C.textDim,2,[5,7]));
      const src=[x-195*Math.sin(s.thetaI),y-195*Math.cos(s.thetaI)];
      K.scope(ctx,{...O.route,id:'incident'},() => (H.arrow(ctx,src,[x,y],H.color(o,'incident',C.amber),K.progress(pr(o.p || bd(o.p)),{i:1,n:3,spread:.45}))));
      const ref=[x+195*Math.sin(s.thetaI),y-195*Math.cos(s.thetaI)];
      ctx.save();ctx.globalAlpha*=s.tir?1:0.35;
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,[x,y],ref,C.coral,K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));ctx.restore();
      if(!s.tir)K.scope(ctx,{...O.route,id:'transmitted'},() => (H.arrow(ctx,[x,y],[x+250*Math.sin(s.thetaT),y+250*Math.cos(s.thetaT)],H.color(o,'transmitted',C.tealLt),K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));
      ctx.beginPath();ctx.arc(x,y,60,-Math.PI/2-s.thetaI,-Math.PI/2);ctx.strokeStyle=C.amber;ctx.lineWidth=3;K.scope(ctx,O.outline,() => (ctx.stroke()));
      if(!s.tir){ctx.beginPath();ctx.arc(x,y,75,Math.PI/2-s.thetaT,Math.PI/2);ctx.strokeStyle=C.tealLt;K.scope(ctx,O.outline,() => (ctx.stroke()));}
    });
    // One light pulse changes direction at the boundary. Travel durations
    // use distance times refractive index, keeping the slower medium slower.
    const src=[x-195*Math.sin(s.thetaI),y-195*Math.cos(s.thetaI)];
    const end=s.tir?[x+195*Math.sin(s.thetaI),y-195*Math.cos(s.thetaI)]:
      [x+250*Math.sin(s.thetaT),y+250*Math.cos(s.thetaT)];
    const travel=11.7,ratio=s.tir?1:250*s.n2/(195*s.n1),incoming=travel/(1+ratio),bend=1.2+incoming;
    EX.motion.mover(ctx,clock,{start:1.2,end:bend,path:[src,[x,y]],ease:'linear'});
    EX.motion.arrival(ctx,F.seg(clock,bend,bend+.4),{x,y,r:22});
    EX.motion.mover(ctx,clock,{start:bend+.4,end:13.3,path:[[x,y],end],ease:'linear'});
    EX.motion.arrival(ctx,F.seg(clock,13.3,13.8),{x:end[0],y:end[1],r:22});
    K.scope(ctx,O.text,() => (H.content(ctx,`n₁ = ${H.fmt(s.n1,2)}`,85,240,o)));K.scope(ctx,O.text,() => (H.content(ctx,`n₂ = ${H.fmt(s.n2,2)}`,85,545,o)));
    K.scope(ctx,{...O.ref,id:'normal'},() => (H.call(ctx,o,'normal',x,180,840,185,{color:C.textDim,name:'normal'})));
    K.scope(ctx,O.text,() => (H.text(ctx,`θ₁ = ${H.fmt(s.thetaI*180/Math.PI)}°`,880,295,o,{color:C.amber})));
    K.scope(ctx,O.text,() => (H.text(ctx,s.tir?'No transmitted ray':`θ₂ = ${H.fmt(s.thetaT*180/Math.PI)}°`,880,370,o,{color:C.tealLt})));
    if(s.critical!==null)K.scope(ctx,O.text,() => (H.text(ctx,`θc = ${H.fmt(s.critical*180/Math.PI)}°`,880,450,o)));
    K.scope(ctx,O.text,() => (H.text(ctx,s.tir?'θ₁ > θc':'Frequency unchanged',880,530,o)));
    K.scope(ctx,{...O.label,id:"Transparent media • ray brightness does not encode intensity."},() => (H.note(ctx,'Transparent media • ray brightness does not encode intensity.',o)));
  });}
  K.register('refraction',{draw,solve});
})();
