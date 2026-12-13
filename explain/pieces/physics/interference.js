/* EXPLAIN.interference.draw(ctx,V,o): two same-frequency waves and their sum.
   amplitude:1 (relative units), phase:0 radians (constructive) or Math.PI (destructive),
   frequency:.5 Hz, wavelength:2 m. p,t,labels,highlight:'sum',alpha.
   sample(o,x,t)->{a,b,sum,resultAmplitude}. Curves use the SAME vertical scale.
   Linear superposition; cancellation of displacement is not destruction of energy. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function sample(o={},x=0,t=K.number(o.t)){
    const A=K.number(o.amplitude,O.n17),phase=K.number(o.phase),frequency=K.number(o.frequency,O.n18),wavelength=K.number(o.wavelength,O.n19);
    const phi=F.TAU*(K.number(x)/wavelength-frequency*K.number(t));
    const a=A*Math.sin(phi),b=A*Math.sin(phi+phase);return {a,b,sum:a+b,resultAmplitude:2*A*Math.abs(Math.cos(phase/2)),phase};
  }
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=sample(o);
    K.scope(ctx,O.heading,() => (H.title(ctx,'Interference: add displacements',`Relative phase = ${H.fmt(F.mod(s.phase,F.TAU)*180/Math.PI)}°`,o)));
    [['a','Wave 1',C.tealLt],['b','Wave 2',C.blueLt],['sum','Sum',C.amber]].forEach(([key,title,col],i)=>{ return K.scope(ctx,{...O.region,id:key},() => {
      const y=230+i*155;
      K.scope(ctx,{...O.region,id:"wave"},() => (H.part(ctx,o,i,3,650,y,()=>{
        H.line(ctx,[[260,y],[1170,y]],C.textDim,1,[5,8]);
        H.path(ctx,H.samples(x=>[260+x/6*910,y-27*sample(o,x)[key]],0,6),H.color(o,key,col),K.progress(pr(o.p || bd(o.p)),{i:i,n:3,spread:.45}),5);
        K.scope(ctx,O.text,() => (H.content(ctx,title,60,y+10,o,{color:col})));
      })));
    }); });
    K.scope(ctx,{...O.ref,id:'sum'},() => (H.call(ctx,o,`Result amplitude = ${H.fmt(s.resultAmplitude,2)}`,1100,540-27*sample(o,840/910*6).sum,440,620,{color:C.amber,name:'sum'})));
    K.scope(ctx,{...O.label,id:"Linear waves • same vertical scale • zero displacement ≠ lost energy."},() => (H.note(ctx,'Linear waves • same vertical scale • zero displacement ≠ lost energy.',o)));
  });}
  K.register('interference',{draw,sample});
})();
