/* EXPLAIN.audioWaveforms.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'gallery'|'detail', kind:'sine'|'square'|'saw'|'triangle', terms:9 [1..15]}).
   Gallery: ideal shapes beside first five relative harmonic magnitudes.
   Detail: ideal shape plus finite Fourier sum; first `terms` harmonic slots.
   harmonic(kind,n) gives signed sine coefficient (unit peak ideal waves).
   sample(kind,phase) uses phase in cycles; fourier(kind,phase,terms).
   t slowly scrolls the plotted cycles; harmonic bars remain stationary.
   Parts: sine/square/saw/triangle own wave,harmonics/harmonic-N, captions;
   detail uses ideal, reconstruction, harmonics. Ideal spectra extend forever. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,F=window.FLAT,C=F.C;
  const kinds=['sine','square','saw','triangle'];
  function sample(kind,phase){const u=F.mod(K.num(phase),1);switch(kind){
    case 'square':return u===0||u===.5?0:u<.5?1:-1;
    case 'saw':return u===.5?0:2*(u-Math.floor(u+.5));
    case 'triangle':return 2/Math.PI*Math.asin(Math.sin(F.TAU*u));
    default:return Math.sin(F.TAU*u);}}
  function harmonic(kind,n){if(!Number.isInteger(n)||n<1)return 0;
    if(kind==='square')return n%2?4/(Math.PI*n):0;
    if(kind==='saw')return 2/Math.PI*(n%2?1:-1)/n;
    if(kind==='triangle')return n%2?8/(Math.PI*Math.PI)*(-1)**((n-1)/2)/(n*n):0;
    return n===1?1:0;}
  function fourier(kind,phase,terms=9){let sum=0;const n=Math.round(H.clamp(terms,9,1,15));
    for(let i=1;i<=n;i++)sum+=harmonic(kind,i)*Math.sin(F.TAU*i*K.num(phase));return sum;}
  function bars(ctx,o,kind,x,y,w,h,n){H.part(ctx,o,'harmonics','group',()=>{
    for(let i=1;i<=n;i++)H.part(ctx,o,'harmonic-'+i,'bar',(p,c)=>{
      const bx=x+(i-.5)*w/n,a=Math.abs(harmonic(kind,i)/harmonic(kind,1));
      H.line(ctx,[[bx,y],[bx,y-h*a]],c,Math.min(18,w/n*.3),p);
      if(a===0)H.dot(ctx,bx,y,3,C.textDim,p);
      H.label(ctx,o,'index',i,bx,y+43,{align:'center'});
    },C.amber);
  });}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const detail=o.mode==='detail',kind=H.pick(o.kind,kinds,'square'),n=Math.round(H.clamp(o.terms,9,1,15)),phase=H.phase(o,6);
    H.title(ctx,o,detail?'Building a '+kind+' wave':'Four waveforms and their harmonics',detail?'Blue: ideal • teal: finite Fourier sum':'Left: ideal signal • right: magnitude relative to fundamental');
    if(!detail){kinds.forEach((k,i)=>H.part(ctx,o,k,'group',()=>{
      const y=218+i*123;H.label(ctx,o,'name',k[0].toUpperCase()+k.slice(1),56,y);
      H.part(ctx,o,'wave','edge',(p,c)=>H.curve(ctx,H.samples(u=>[270+410*u,y-18-33*sample(k,2*u-phase)],480),c,p));
      bars(ctx,o,k,780,y-4,420,58,5);
    }));H.note(ctx,o,'Harmonic number → • square/triangle: odd • saw: all integers');}
    else{
      const points=fn=>H.samples(u=>[90+1100*u,315-95*fn(2*u-phase)],640);
      H.part(ctx,o,'ideal','edge',(p,c)=>H.curve(ctx,points(u=>sample(kind,u)),c,p,3),C.blueLt);
      H.part(ctx,o,'reconstruction','edge',(p,c)=>H.curve(ctx,points(u=>fourier(kind,u,n)),c,p,5));
      bars(ctx,o,kind,90,575,1100,110,n);
      H.label(ctx,o,'spectrum-name','Relative harmonic magnitude',90,455);
      H.note(ctx,o,'Finite sum • rounded corners; overshoot near jumps.');
    }
  });}
  K.register('audioWaveforms',{draw,sample,harmonic,fourier});
})();
