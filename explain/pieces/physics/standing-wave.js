/* EXPLAIN.standingWave.draw(ctx,V,o): ideal string fixed at both ends.
   length:3 m, speed:6 m/s, harmonic:1..5 (2), amplitude:.4 m (antinode maximum).
   sample(o,x,t) = A sin(n*pi*x/L) cos(2*pi*f*t); f=n*v/(2L).
   p,t,labels,highlight:'nodes'|'antinodes',alpha. No damping or driving transient. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function sample(o={},x=0,t=K.number(o.t)){
    const length=K.number(o.length,O.n38),speed=K.number(o.speed,O.n39),n=Math.round(K.number(o.harmonic,O.n40)),amplitude=K.number(o.amplitude,O.n41);
    const frequency=n*speed/(2*length),wavelength=2*length/n;
    return {length,speed,n,amplitude,frequency,wavelength,y:amplitude*Math.sin(n*Math.PI*K.number(x)/length)*Math.cos(F.TAU*frequency*K.number(t))};
  }
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=sample(o),x0=120,w=1040,y=365,k=100/s.amplitude;
    K.scope(ctx,O.heading,() => (H.title(ctx,'Standing wave: fixed ends',`Harmonic n = ${s.n} • f = nv/(2L) = ${H.fmt(s.frequency)} Hz`,o)));
    H.part(ctx,o,0,3,640,y,()=>{
      K.scope(ctx,{...O.ref,id:"left-support"},()=>H.box(ctx,x0-14,y-125,20,250,C.tealDk,8));K.scope(ctx,{...O.ref,id:"right-support"},()=>H.box(ctx,x0+w-6,y-125,20,250,C.tealDk,8));
      K.scope(ctx,{...O.route,id:"baseline"},()=>H.line(ctx,[[x0,y],[x0+w,y]],C.textDim,2,[5,8]));
      for(const sign of [-1,1])K.scope(ctx,{...O.region,id:"detail-" + sign},()=>H.line(ctx,H.samples(x=>[x0+x/s.length*w,y-sign*100*Math.sin(s.n*Math.PI*x/s.length)],0,s.length),F.rgba(C.blueLt,0.3),2,[5,6]));
      K.scope(ctx,{...O.route,id:"envelope"},() => (H.path(ctx,H.samples(x=>[x0+x/s.length*w,y-k*sample(o,x).y],0,s.length),C.tealLt,K.progress(pr(o.p || bd(o.p)),{spread:.45}),6)));
      for(let j=0;j<=s.n;j++)K.scope(ctx,{...O.region,id:"particle-" + j},() => (H.dot(ctx,x0+w*j/s.n,y,9,H.color(o,'nodes',C.coral))));
    });
    K.scope(ctx,{...O.ref,id:'nodes'},() => (H.call(ctx,o,'node: stays still',x0+w/s.n,y,70,570,{color:C.coral,name:'nodes'})));
    const ax=x0+w/(2*s.n);
    K.scope(ctx,{...O.ref,id:'antinodes'},() => (H.call(ctx,o,'antinode: largest motion',ax,y-100,630,190,{color:C.tealLt,name:'antinodes'})));
    K.scope(ctx,O.text,() => (H.text(ctx,`L = ${H.fmt(s.length)} m`,650,570,o)));K.scope(ctx,O.text,() => (H.text(ctx,`λ = ${H.fmt(s.wavelength)} m`,950,570,o)));
    K.scope(ctx,{...O.label,id:"Equal opposing waves • dashed curves show the displacement envelope."},() => (H.note(ctx,'Equal opposing waves • dashed curves show the displacement envelope.',o)));
  });}
  K.register('standingWave',{draw,sample});
})();
