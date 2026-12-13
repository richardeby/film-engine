/* EXPLAIN.quantumWavefunction.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'line'|'box',n:2 [1,4], interval:[.35,.65] (box x/L),
   lineInterval:[-1,1] (line x/sigma)}).
   sample(x,o) -> {re,im,density}; probability(a,b,o) -> interval probability.
   Line: normalized Gaussian harmonic-oscillator ground state, x in sigma,
   dimensionless time phase t; box: infinite-well eigenstate, x in L, phase n²t.
   t rotates complex phase; density is stationary. Line view crops at +/-4 sigma.
   Curves are amplitudes/density, never particle tracks or energy heights. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  function model(o={}){return {box:o.mode==='box',n:Math.round(H.bound(o.n,2,1,4)),t:K.num(o.t)};}
  function sample(x,o={}){const m=model(o);x=K.num(x);const a=m.box?(x<0||x>1?0:Math.SQRT2*Math.sin(m.n*Math.PI*x)):Math.pow(2*Math.PI,-.25)*Math.exp(-x*x/4);
    const phase=(m.box?m.n*m.n:1)*m.t;return {re:a*Math.cos(phase),im:-a*Math.sin(phase),density:a*a};}
  // Bounded Simpson quadrature for the Gaussian; exact box antiderivative.
  function probability(a,b,o={}){const m=model(o);a=H.bound(a,0,m.box?0:-12,m.box?1:12);b=H.bound(b,1,m.box?0:-12,m.box?1:12);if(b<a)[a,b]=[b,a];
    if(m.box){const fn=x=>x-Math.sin(2*m.n*Math.PI*x)/(2*m.n*Math.PI);return F.clamp(fn(b)-fn(a));}
    let sum=0;const n=512,h=(b-a)/n;for(let i=0;i<=n;i++)sum+=(i===0||i===n?1:i%2?4:2)*sample(a+i*h,o).density;return F.clamp(sum*h/3);}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,s=>{
    const m=model(o),lo=m.box?0:-4,hi=m.box?1:4,x=u=>240+(u-lo)/(hi-lo)*940;
    const supplied=m.box?o.interval:o.lineInterval,def=m.box?[.35,.65]:[-1,1];
    const pair=Array.isArray(supplied)&&supplied.length===2?supplied:def;
    const bounds=pair.map((v,i)=>H.bound(v,def[i],lo,hi)).sort((a,b)=>a-b),prob=probability(...bounds,o);
    H.title(ctx,s,'Wavefunction → probability',m.box?'Infinite box: n = '+m.n+'; coordinate u = x/L':'Gaussian ground state; coordinate u = x/σ');
    H.part(ctx,s,'amplitude','group',()=>{
      H.part(ctx,s,'axis','axis',q=>H.ink(ctx,q,()=>H.line(ctx,[[240,300],[1180,300]],C.textDim,2)));
      for(const [id,col] of [['re',C.tealLt],['im',C.blueLt]])H.part(ctx,s,id,'edge',q=>H.ink(ctx,q,()=>H.curve(ctx,H.samples(u=>[x(u),300-65*sample(u,o)[id]],lo,hi),q,H.accent(s,id,col))));
      H.content(ctx,s,'label','ψ',65,295,{size:46});
      H.content(ctx,s,'real-key','Re ψ',245,183,{color:C.tealLt});H.content(ctx,s,'imaginary-key','Im ψ',435,183,{color:C.blueLt});
    });
    H.part(ctx,s,'probability','group',()=>{
      H.part(ctx,s,'axis','axis',q=>H.ink(ctx,q,()=>H.line(ctx,[[240,555],[1180,555]],C.textDim,2)));
      const scale=m.box?65:290;
      H.part(ctx,s,'interval','region',q=>{
        H.ink(ctx,q,()=>H.area(ctx,H.samples(u=>[x(u),555-scale*sample(u,o).density],...bounds,80),555,F.rgba(H.accent(s,'interval',C.amber),.35)));
        H.content(ctx,s,'value','Shaded area = '+H.pct(prob),590,620,{color:C.amberCore});
      });
      H.part(ctx,s,'density','edge',q=>H.ink(ctx,q,()=>H.curve(ctx,H.samples(u=>[x(u),555-scale*sample(u,o).density],lo,hi),q,H.accent(s,'density',C.amber))));
      H.content(ctx,s,'label','|ψ|²',65,485,{size:46});
      H.content(ctx,s,'definition','Probability density',240,392);
      H.content(ctx,s,'left-tick',String(lo),240,607,{align:'center'});H.content(ctx,s,'right-tick',String(hi),1180,607,{align:'center'});
    });
    if(m.box)H.part(ctx,s,'walls','group',()=>{for(const [id,xx] of [['left',240],['right',1180]])H.part(ctx,s,id,'region',q=>H.ink(ctx,q,()=>H.line(ctx,[[xx,210],[xx,555]],C.blueLt,6)));});
    H.note(ctx,s,m.box?'Area gives chance; ψ = 0 at both infinite walls.':'Stationary density; total area = 1; tails extend off-screen.');
  });}
  K.register('quantumWavefunction',{draw,model,sample,probability});
})();
