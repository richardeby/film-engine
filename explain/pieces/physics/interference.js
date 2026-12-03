/* EXPLAIN.interference.draw(ctx,V,o): two same-frequency waves and their sum.
   amplitude:1 (relative units), phase:0 radians (constructive) or Math.PI (destructive),
   frequency:.5 Hz, wavelength:2 m. p,t,labels,highlight:'sum',alpha.
   sample(o,x,t)->{a,b,sum,resultAmplitude}. Curves use the SAME vertical scale.
   Linear superposition; cancellation of displacement is not destruction of energy. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function sample(o={},x=0,t=H.time(o)){
    const A=H.range(o.amplitude,1,0,1.5),phase=H.num(o.phase),frequency=H.range(o.frequency,0.5,0.1,3),wavelength=H.range(o.wavelength,2,1,4);
    const phi=F.TAU*(H.num(x)/wavelength-frequency*H.num(t));
    const a=A*Math.sin(phi),b=A*Math.sin(phi+phase);return {a,b,sum:a+b,resultAmplitude:2*A*Math.abs(Math.cos(phase/2)),phase};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Interference: add displacements',`Relative phase = ${H.fmt(F.mod(s.phase,F.TAU)*180/Math.PI)}°`,o)));
    [['a','Wave 1',C.tealLt],['b','Wave 2',C.blueLt],['sum','Sum',C.amber]].forEach(([key,title,col],i)=>{ return H.scope(ctx, key, 'region', () => {
      const y=230+i*155;
      H.scope(ctx, "wave", 'region', () => (H.part(ctx,o,i,3,650,y,()=>{
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[260,y],[1170,y]],C.textDim,1,[5,8])));
        H.leaf(ctx, "path", 'edge', () => (H.path(ctx,H.samples(x=>[260+x/6*910,y-27*sample(o,x)[key]],0,6),H.color(o,key,col),window.EXPLAIN.parts.progress(H.p(o,i,3)),5)));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,title,60,y+10,o,{color:col})));
      })));
    }); });
    H.reference(ctx, 'sum', 'label', () => (H.call(ctx,o,`Result amplitude = ${H.fmt(s.resultAmplitude,2)}`,1100,540-27*sample(o,840/910*6).sum,440,620,{color:C.amber,name:'sum'})));
    H.leaf(ctx, "Linear waves • same vertical scale • zero displacement ≠ lost energy.", 'label', () => (H.note(ctx,'Linear waves • same vertical scale • zero displacement ≠ lost energy.',o)));
  });}
  H.register('interference',{draw,sample});
})();
