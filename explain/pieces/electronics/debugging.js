/* EXPLAIN.electronicsDebugging.draw(ctx,V,{step:0..2,result:'check'|'pass'|'fail',p,t,labels,alpha,highlight})
   Power -> ground -> signal diagnostic priority, not a universal algorithm.
   Missing step cycles emphasis every 3 s; result never changes automatically.
   t pulses emphasis, not measured signal. Ground means circuit 0 V reference,
   not protective earth. Every repair/re-wire is performed de-energized. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C;
  const names=['power','ground','signal'];
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const step=Number.isFinite(o.step)?Math.round(F.clamp(o.step,0,2)):Math.floor(F.mod(o.t,9)/3),result=['pass','fail'].includes(o.result)?o.result:'check';
    H.title(ctx,o,'Debug in a useful order','Inspect • compare expected and measured • change one thing');
    names.forEach((id,i)=>H.part(ctx,o,id,'node',(_,col)=>{
      const x=56+i*408;H.box(ctx,x,195,352,160,col(i===step?C.tealDk:C.indigo));
      H.text(ctx,o,'number',String(i+1),x+30,247,{size:42,color:C.amber});H.text(ctx,o,'label',id[0].toUpperCase()+id.slice(1),x+90,247,{size:42});
      (H.text(ctx,o,'detail',['Voltage at the load','Return path to 0 V','Follow each stage'][i],x+25,310));
      H.part(ctx,o,'active','mark',()=>{if(i===step)H.dot(ctx,x+317,225,6+Math.sin(o.t*2),C.amber);});
    }));
    [0,1].forEach(i=>H.part(ctx,o,'pass-arrow-'+i,'edge',()=>{H.arrow(ctx,[[414+i*408,275],[451+i*408,275]]);(H.annotationEnabled(o, "result") ? H.text(ctx,o,'label','OK',433+i*408,185,{align:'center'}) : undefined);}));
    H.annotationPart(ctx,o,'decision','card',(_,col)=>{
      H.box(ctx,90,405,1100,213,col(C.indigo));
      const heading=result==='fail'?'Mismatch: stop here and investigate':result==='pass'?'Matches expectation: continue methodically':'Check '+names[step]+' before moving on';
      H.text(ctx,o,'heading',heading,125,458,{size:40,color:result==='fail'?C.coral:C.amberCore});
      const lines=result==='fail'?['Remove power before rewiring or replacing parts.','Record the fault; fix one cause; repeat affected checks.']:step===0?['Check polarity, source voltage and voltage at the load.','Voltage collapses? Check supply and load current.']:step===1?['Power off; discharge safely; check the return path.','Parallel paths can mislead continuity: isolate as needed.']:['Compare each stage’s input and output with expectations.','A DC meter cannot show fast waveforms.'];
      lines.forEach((s,i)=>H.text(ctx,o,'instruction-'+i,s,125,523+i*56));
    });
    H.note(ctx,o,'Circuit ground = 0 V reference • never bypass protection to make a fault disappear.');return {step,result};
  });}
  H.register('electronicsDebugging',{draw});
})();
