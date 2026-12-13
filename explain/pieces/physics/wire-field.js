/* EXPLAIN.wireField.draw(ctx,V,o): end-on view of a long straight wire.
   current:5 A signed; positive is out of page (dot), negative into page (cross).
   radius:.05 m for numerical B=mu0*abs(I)/(2*pi*r) in air/vacuum; mu0≈4*pi*1e-7.
   solve(o) exposes B (tesla), current,radius. p,t,labels,highlight:'field',alpha.
   Infinite thin-wire model; visible circle radii are diagram units. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function solve(o={}){const current=K.number(o.current,O.n43),radius=K.number(o.radius,O.n44);return {current,radius,B:2e-7*Math.abs(current)/radius};}
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=solve(o),cx=420,cy=375,sign=Math.sign(s.current);
    K.scope(ctx,O.heading,() => (H.title(ctx,'Magnetic field around a wire','End-on view • right-hand grip rule',o)));
    H.part(ctx,o,0,3,cx,cy,()=>{
      if(sign)for(let j=0;j<3;j++){ K.scope(ctx,{...O.region,id:"ray-" + j},() => {
        const r=80+j*65,pts=H.samples(a=>[cx+r*Math.cos(a),cy-r*Math.sin(a)],0,F.TAU);
        K.scope(ctx,{...O.route,id:"field"},() => (H.path(ctx,pts,H.color(o,'field',C.tealLt),K.progress(pr(o.p || bd(o.p)),{i:j,n:3,spread:.45}),3)));
        const a=0.65+j*1.8;
        F.arrow(ctx,H.samples(u=>[cx+r*Math.cos(u),cy-r*Math.sin(u)],a,a+sign*0.38,12),K.progress(pr(o.p || bd(o.p)),{i:j,n:3,spread:.45}),{color:C.tealLt,width:4,head:10,smooth:false});
      }); }
      K.scope(ctx,{...O.ref,id:"wire"},()=>H.dot(ctx,cx,cy,30,C.blue));
      if(sign>0)K.scope(ctx,O.dot,()=>H.dot(ctx,cx,cy,8,C.amber));
      if(sign<0){K.scope(ctx,{...O.route,id:"wire-direction"},()=>H.line(ctx,[[cx-11,cy-11],[cx+11,cy+11]],C.amber,5));K.scope(ctx,{...O.route,id:"wire-direction"},()=>H.line(ctx,[[cx-11,cy+11],[cx+11,cy-11]],C.amber,5));}
    });
    K.scope(ctx,O.annotation,() => (H.call(ctx,o,s.current>0?'current out of page':s.current<0?'current into page':'no current',cx,cy,760,220,{color:C.amber})));
    K.scope(ctx,O.text,() => (H.text(ctx,`I = ${H.fmt(s.current)} A`,800,335,o)));K.scope(ctx,O.text,() => (H.text(ctx,`r = ${H.fmt(s.radius,3)} m`,800,395,o)));
    K.scope(ctx,O.text,() => (H.text(ctx,`B ≈ ${H.fmt(s.B*1e6,2)} μT`,800,455,o,{color:C.tealLt})));
    K.scope(ctx,{...O.ref,id:"B = μ₀|I| / (2πr)"},() => (H.text(ctx,'B = μ₀|I| / (2πr)',800,535,o)));
    K.scope(ctx,{...O.label,id:"Long thin wire • circles are schematic • dot out, cross in."},() => (H.note(ctx,'Long thin wire • circles are schematic • dot out, cross in.',o)));
  });}
  K.register('wireField',{draw,solve});
})();
