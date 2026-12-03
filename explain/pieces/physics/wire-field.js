/* EXPLAIN.wireField.draw(ctx,V,o): end-on view of a long straight wire.
   current:5 A signed; positive is out of page (dot), negative into page (cross).
   radius:.05 m for numerical B=mu0*abs(I)/(2*pi*r) in air/vacuum; mu0≈4*pi*1e-7.
   solve(o) exposes B (tesla), current,radius. p,t,labels,highlight:'field',alpha.
   Infinite thin-wire model; visible circle radii are diagram units. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function solve(o={}){const current=H.range(o.current,5,-100,100),radius=H.range(o.radius,0.05,0.001,10);return {current,radius,B:2e-7*Math.abs(current)/radius};}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=solve(o),cx=420,cy=375,sign=Math.sign(s.current);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Magnetic field around a wire','End-on view • right-hand grip rule',o)));
    H.part(ctx,o,0,3,cx,cy,()=>{
      if(sign)for(let j=0;j<3;j++){ H.scope(ctx, "ray-" + j, 'region', () => {
        const r=80+j*65,pts=H.samples(a=>[cx+r*Math.cos(a),cy-r*Math.sin(a)],0,F.TAU);
        H.reference(ctx, "field", 'edge', () => (H.path(ctx,pts,H.color(o,'field',C.tealLt),window.EXPLAIN.parts.progress(H.p(o,j,3)),3)));
        const a=0.65+j*1.8;
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,H.samples(u=>[cx+r*Math.cos(u),cy-r*Math.sin(u)],a,a+sign*0.38,12),window.EXPLAIN.parts.progress(H.p(o,j,3)),{color:C.tealLt,width:4,head:10,smooth:false})));
      }); }
      H.reference(ctx, "wire", 'region', () => (H.dot(ctx,cx,cy,30,C.blue)));
      if(sign>0)H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,cx,cy,8,C.amber)));
      if(sign<0){H.reference(ctx, "wire-direction", 'edge', () => (H.line(ctx,[[cx-11,cy-11],[cx+11,cy+11]],C.amber,5)));H.reference(ctx, "wire-direction", 'edge', () => (H.line(ctx,[[cx-11,cy+11],[cx+11,cy-11]],C.amber,5)));}
    });
    H.reference(ctx, "annotation", 'label', () => (H.call(ctx,o,s.current>0?'current out of page':s.current<0?'current into page':'no current',cx,cy,760,220,{color:C.amber})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`I = ${H.fmt(s.current)} A`,800,335,o)));H.leaf(ctx, "text", 'label', () => (H.text(ctx,`r = ${H.fmt(s.radius,3)} m`,800,395,o)));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`B ≈ ${H.fmt(s.B*1e6,2)} μT`,800,455,o,{color:C.tealLt})));
    H.reference(ctx, "B = μ₀|I| / (2πr)", 'label', () => (H.text(ctx,'B = μ₀|I| / (2πr)',800,535,o)));
    H.leaf(ctx, "Long thin wire • circles are schematic • dot out, cross in.", 'label', () => (H.note(ctx,'Long thin wire • circles are schematic • dot out, cross in.',o)));
  });}
  H.register('wireField',{draw,solve});
})();
