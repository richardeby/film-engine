/* EXPLAIN.standingWave.draw(ctx,V,o): ideal string fixed at both ends.
   length:3 m, speed:6 m/s, harmonic:1..5 (2), amplitude:.4 m (antinode maximum).
   sample(o,x,t) = A sin(n*pi*x/L) cos(2*pi*f*t); f=n*v/(2L).
   p,t,labels,highlight:'nodes'|'antinodes',alpha. No damping or driving transient. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function sample(o={},x=0,t=H.time(o)){
    const length=H.range(o.length,3,1,10),speed=H.range(o.speed,6,0.1,100),n=Math.round(H.range(o.harmonic,2,1,5)),amplitude=H.range(o.amplitude,0.4,0.01,1);
    const frequency=n*speed/(2*length),wavelength=2*length/n;
    return {length,speed,n,amplitude,frequency,wavelength,y:amplitude*Math.sin(n*Math.PI*H.num(x)/length)*Math.cos(F.TAU*frequency*H.num(t))};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o),x0=120,w=1040,y=365,k=100/s.amplitude;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Standing wave: fixed ends',`Harmonic n = ${s.n} • f = nv/(2L) = ${H.fmt(s.frequency)} Hz`,o)));
    H.part(ctx,o,0,3,640,y,()=>{
      H.reference(ctx, "left-support", 'region', () => (H.box(ctx,x0-14,y-125,20,250,C.tealDk,8)));H.reference(ctx, "right-support", 'region', () => (H.box(ctx,x0+w-6,y-125,20,250,C.tealDk,8)));
      H.reference(ctx, "baseline", 'edge', () => (H.line(ctx,[[x0,y],[x0+w,y]],C.textDim,2,[5,8])));
      for(const sign of [-1,1])H.scope(ctx, "detail-" + sign, 'region', () => (H.line(ctx,H.samples(x=>[x0+x/s.length*w,y-sign*100*Math.sin(s.n*Math.PI*x/s.length)],0,s.length),F.rgba(C.blueLt,0.3),2,[5,6])));
      H.reference(ctx, "envelope", 'edge', () => (H.path(ctx,H.samples(x=>[x0+x/s.length*w,y-k*sample(o,x).y],0,s.length),C.tealLt,window.EXPLAIN.parts.progress(H.p(o)),6)));
      for(let j=0;j<=s.n;j++)H.scope(ctx, "particle-" + j, 'region', () => (H.dot(ctx,x0+w*j/s.n,y,9,H.color(o,'nodes',C.coral))));
    });
    H.reference(ctx, 'nodes', 'label', () => (H.call(ctx,o,'node: stays still',x0+w/s.n,y,70,570,{color:C.coral,name:'nodes'})));
    const ax=x0+w/(2*s.n);
    H.reference(ctx, 'antinodes', 'label', () => (H.call(ctx,o,'antinode: largest motion',ax,y-100,630,190,{color:C.tealLt,name:'antinodes'})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`L = ${H.fmt(s.length)} m`,650,570,o)));H.leaf(ctx, "text", 'label', () => (H.text(ctx,`λ = ${H.fmt(s.wavelength)} m`,950,570,o)));
    H.leaf(ctx, "Equal opposing waves • dashed curves show the displacement envelope.", 'label', () => (H.note(ctx,'Equal opposing waves • dashed curves show the displacement envelope.',o)));
  });}
  H.register('standingWave',{draw,sample});
})();
