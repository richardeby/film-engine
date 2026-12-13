/* EXPLAIN.qcompGrover.draw(ctx,V,{p,t,alpha,labels,highlight,marked:0..7=5,
     step:0..6}). model(o) -> amplitudes,probabilities,mean,iterations,operation.
   Eight items, one marked oracle answer. step 0 uniform; odd steps flip the
   marked sign; even steps reflect amplitudes about their mean. Default step
   floor(max(0,t)/2), capped at 6. Exact completed operations; no continuous
   bar tween pretending to be unitary evolution. Iterations 1,2,3 have success
   78.125%,94.53125%,33.0078125%. Extra iterations can undo the gain.
   Parts: operation, amplitudes/{axis,item-0..7}, success, title,note. Each item
   owns amplitude,basis,probability. Signed bar height = amplitude, not chance.
   Query-model toy; oracle construction, data loading and hardware cost omitted.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,C=window.FLAT.C,R=EX.kit;
  function model(o={}){
    o=o||{};const step=K.stage(o,7),marked=K.int(o.marked,5,0,7);let a=Array(8).fill(1/Math.sqrt(8));
    for(let j=1;j<=step;j++){if(j%2)a=a.map((v,i)=>i===marked?-v:v);else{const mean=a.reduce((s,v)=>s+v,0)/8;a=a.map(v=>2*mean-v);}}
    const probabilities=a.map(v=>v*v);
    return {step,marked,amplitudes:a,probabilities,mean:a.reduce((s,v)=>s+v,0)/8,iterations:Math.floor(step/2),operation:step===0?'Prepare equal amplitudes':step%2?'Oracle: flip the marked sign':'Diffusion: reflect about the mean',success:probabilities[marked]};
  }
  function draw(ctx,V,o={}){
    const s=K.begin(ctx,V,o);try{const m=model(o);
      K.header(ctx,s,'Grover search: eight possibilities','One marked answer • ideal oracle model');
      K.part(ctx,s,'operation','row',q=>{
        (q.labels && K.box(ctx,q,56,150,1168,74,C.navy));K.text(ctx,q,'step',m.step+' / 6   '+m.operation,80,200,40,C.amberCore);
      });
      K.part(ctx,s,'amplitudes','group',q=>{
        K.part(ctx,q,'axis','axis',r=>{
          K.line(ctx,r,[[130,400],[1210,400]],C.blueLt,2);
          K.content(ctx,r,'plus','+1',56,312,36,C.textDim);K.content(ctx,r,'zero','0',76,412,36,C.textDim);K.content(ctx,r,'minus','−1',56,512,36,C.textDim);
        });
        m.amplitudes.forEach((a,i)=>K.part(ctx,q,'item-'+i,'bar',r=>{
          const x=150+i*134,y=400-a*100;
          K.part(ctx,r,'amplitude','bar',u=>{K.box(ctx,u,x,Math.min(y,400),86,Math.abs(a)*100,i===m.marked?C.amber:a<0?C.blue:C.teal,6);});
          K.content(ctx,r,'basis',i.toString(2).padStart(3,'0'),x+43,554,36,i===m.marked?C.amberCore:C.textDim,'center');
          K.content(ctx,r,'probability',Math.round(m.probabilities[i]*1000)/10+'%',x+43,598,36,C.text,'center');
        }));
      });
      K.part(ctx,s,'success','row',q=>K.text(ctx,q,'value','Marked '+m.marked.toString(2).padStart(3,'0')+': '+K.percent(m.success)+' success; completed iterations: '+m.iterations,56,638,36,C.amberCore));
      K.note(ctx,s,'Signed amplitudes; chance = amplitude². Stop at the peak.');return m;
    }finally{ctx.restore();}
  }
  R.register('qcompGrover',{draw,model});
})();
