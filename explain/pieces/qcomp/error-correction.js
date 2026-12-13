/* EXPLAIN.qcompErrorCorrection.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'dephase'|'code', tau:0..4, step:0..3, errorQubit:-1|0|1|2=1}).
   Default dephase: tau=min(max(t/3,0),4). Pure dephasing of |+>, coherence
   exp(-tau), Pz0=Pz1=1/2, Px+=(1+exp(-tau))/2; no T1 relaxation.
   Code: arbitrary alpha|000>+beta|111>, one X error on chosen q (-1 none).
   step default floor(t/2) capped 3: encode,error,syndrome,correct. model(o)
   returns phase/state statistics, syndrome [Z0Z1,Z1Z2], input/error/output
   basis words. A 3-qubit repetition code corrects one X, NOT arbitrary noise.
   No copying unknown states; ideal encoding/ancillas/gates/readout/decoder.
   Parts dephase: coherence/{disk,vector},readout/{z-0,x-plus}; code:
   logical/{physical-0..2},syndrome/{check-01,check-12},state,procedure.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,C=window.FLAT.C,R=EX.kit;
  function model(o={}){
    o=o||{};const tau=Math.max(0,Math.min(4,K.num(o.tau,Math.max(0,K.num(o.t))/3))),coherence=Math.exp(-tau),step=K.stage(o,4),errorQubit=K.int(o.errorQubit,1,-1,2);
    const hasError=step>=1&&step<3&&errorQubit>=0,mask=errorQubit<0?0:1<<(2-errorQubit);
    const words=[hasError?mask:0,hasError?7^mask:7].map(v=>v.toString(2).padStart(3,'0'));
    const syndrome=[errorQubit===0||errorQubit===1?-1:1,errorQubit===1||errorQubit===2?-1:1];
    return {tau,coherence,purity:(1+coherence*coherence)/2,pz:[.5,.5],pxPlus:(1+coherence)/2,step,errorQubit,hasError,words,syndrome,syndromeRead:step>=2};
  }
  function draw(ctx,V,o={}){
    o=o||{};const s=K.begin(ctx,V,o);try{const m=model(o);
      if(o.mode==='code'){
        K.header(ctx,s,'One logical qubit, three physical qubits','Toy repetition code • protect against one bit-flip (X) error');
        K.part(ctx,s,'state','region',q=>K.content(ctx,q,'equation','|ψ encoded⟩ = α|'+m.words[0]+'⟩ + β|'+m.words[1]+'⟩',56,184,44,C.amberCore));
        K.part(ctx,s,'logical','group',q=>{
          K.box(ctx,q,56,220,760,292,C.navy);
          K.content(ctx,q,'label','One encoded state, not three copies',82,269,36,C.tealLt);
          [0,1,2].forEach(i=>K.part(ctx,q,'physical-'+i,'node',r=>{
            const x=185+i*248;K.dot(ctx,r,x,370,58,C.tealDk);K.ring(ctx,r,x,370,58,C.tealLt);
            K.content(ctx,r,'name','q'+i,x,384,40,C.text,'center');
            K.part(ctx,r,'error','mark',u=>{
              if(m.hasError&&m.errorQubit===i){K.box(ctx,u,x+30,306,50,50,C.blue,10);K.content(ctx,u,'symbol','X',x+55,344,36,C.amberCore,'center');}
            });
            K.content(ctx,r,'kind','physical',x,477,36,C.textDim,'center');
          }));
        });
        K.part(ctx,s,'syndrome','group',q=>{
          K.box(ctx,q,846,220,378,292,C.navy);K.content(ctx,q,'heading','Parity checks',872,269,36,C.tealLt);
          ['01','12'].forEach((pair,i)=>K.part(ctx,q,'check-'+pair,'row',r=>K.content(ctx,r,'value','Z'+pair[0]+'Z'+pair[1]+' = '+(m.syndromeRead?(m.syndrome[i]>0?'+1':'−1'):'?'),872,351+i*67,40)));
          K.text(ctx,q,'record',m.syndromeRead?'Recorded syndrome':'Not read yet',872,477,36,C.textDim);
        });
        K.part(ctx,s,'procedure','row',q=>{
          const names=['Encode','An X error occurs','Read syndrome','Apply recovery'];
          K.text(ctx,q,'step',m.errorQubit<0&&m.step===1?'1: No error in this example':m.step+': '+names[m.step],56,572,40,C.amberCore);
          K.text(ctx,q,'detail',m.step===3?'The same unknown α and β are preserved.':'Checks reveal the error location, not α or β.',56,624);
        });
        K.note(ctx,s,'Corrects one X error; phase (Z) errors are unprotected.');
      }else{
        K.header(ctx,s,'Decoherence can erase relative phase','Pure dephasing of |+⟩ • simplified exponential model');
        K.part(ctx,s,'coherence','group',q=>{
          K.part(ctx,q,'disk','region',r=>{K.dot(ctx,r,300,350,138,C.navy);K.ring(ctx,r,300,350,138,C.blueLt);K.line(ctx,r,[[145,350],[455,350]],C.blueLt,2);});
          K.part(ctx,q,'vector','mark',r=>{K.arrow(ctx,r,[[300,350],[300+130*m.coherence,350]],C.tealLt);K.dot(ctx,r,300+130*m.coherence,350,8,C.tealLt);});
          K.text(ctx,q,'caption','Bloch-vector projection',300,546,36,C.text,'center');
          K.text(ctx,q,'value','Coherence: '+K.fixed(m.coherence,3),300,600,36,C.textDim,'center');
        });
        K.part(ctx,s,'readout','group',q=>{
          K.text(ctx,q,'z-label','Z readout: P(0) = P(1)',640,221,36,C.tealLt);
          K.probability(ctx,q,'z-0','P(0)',.5,640,256,550);
          K.text(ctx,q,'x-label','X readout reveals phase loss',640,399,36,C.tealLt);
          K.probability(ctx,q,'x-plus','P(+)',m.pxPlus,640,433,550,C.blue);
          K.text(ctx,q,'time','τ = t / T₂ = '+K.fixed(m.tau,2),640,600,36,C.textDim);
        });
        K.note(ctx,s,'Coherence shrinks; Z populations stay 50/50 here.');
      }return m;
    }finally{ctx.restore();}
  }
  R.register('qcompErrorCorrection',{draw,model});
})();
