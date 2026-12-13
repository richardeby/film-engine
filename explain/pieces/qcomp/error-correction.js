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
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,F=window.FLAT,C=F.C,R=EX.kit;
  function model(o={}){
    o=o||{};const tau=Math.max(0,Math.min(4,K.num(o.tau,Math.max(0,K.num(o.t))/3))),coherence=Math.exp(-tau),step=K.stage(o,4),errorQubit=K.int(o.errorQubit,1,-1,2);
    const hasError=step>=1&&step<3&&errorQubit>=0,mask=errorQubit<0?0:1<<(2-errorQubit);
    const words=[hasError?mask:0,hasError?7^mask:7].map(v=>v.toString(2).padStart(3,'0'));
    const syndrome=[errorQubit===0||errorQubit===1?-1:1,errorQubit===1||errorQubit===2?-1:1];
    return {tau,coherence,purity:(1+coherence*coherence)/2,pz:[.5,.5],pxPlus:(1+coherence)/2,step,errorQubit,hasError,words,syndrome,syndromeRead:step>=2};
  }
  // not yet in EXPLAIN.kit: complementary full-size glyph clipping for a
  // discrete syndrome/state replacement. The pack still owns all text/parts.
  function replacement(ctx,s,id,before,after,u,x,y,size=36,color=C.text,content=true){
    const paint=content?K.content:K.text;
    if(before===after||u>=1)return paint(ctx,s,id,after,x,y,size,color);
    const height=size+14,cut=height*F.smooth(u);
    for(const [text,top,h] of [[after,y-size,cut],[before,y-size+cut,height-cut]]){
      if(h<=0)continue;
      ctx.save();ctx.beginPath();ctx.rect(x-4,top,1168,h);ctx.clip();
      paint(ctx,s,id,text,x,y,size,color);ctx.restore();
    }
  }
  function draw(ctx,V,o={}){
    o=o||{};const time=R.number(o.t,{min:0,max:16}),automatic=o.mode==='code'&&!Number.isFinite(o.step);
    const step=time<2.8?0:time<6.4?1:time<13?2:3;
    const s=K.begin(ctx,V,o.mode==='code'?{...o,p:1}:o);try{
      const m=model(automatic?{...o,step}:o),previous=model({...o,step:Math.max(0,m.step-1)});
      const change=[0,2.8,6.4,13][m.step],u=automatic?F.seg(time,change,change+.45):1;
      if(o.mode==='code'){
        K.header(ctx,s,'One logical qubit, three physical qubits','Toy repetition code • protect against one bit-flip (X) error');
        K.part(ctx,s,'state','region',q=>replacement(ctx,q,'equation',
          '|ψ encoded⟩ = α|'+previous.words[0]+'⟩ + β|'+previous.words[1]+'⟩',
          '|ψ encoded⟩ = α|'+m.words[0]+'⟩ + β|'+m.words[1]+'⟩',u,56,184,44,C.amberCore));
        K.part(ctx,s,'logical','group',q=>{
          K.box(ctx,q,56,220,760,292,C.navy);
          K.content(ctx,q,'label','One encoded state, not three copies',82,269,36,C.tealLt);
          [0,1,2].forEach(i=>K.part(ctx,q,'physical-'+i,'node',r=>{
            const x=185+i*248;K.dot(ctx,r,x,370,58,C.tealDk);K.ring(ctx,r,x,370,58,C.tealLt);
            K.content(ctx,r,'name','q'+i,x,384,40,C.text,'center');
            K.part(ctx,r,'error','mark',u=>{
              const growth=automatic?F.smooth(F.seg(time,2.8,3.25))*(1-F.smooth(F.seg(time,13,13.45))):+m.hasError;
              if(growth>0&&m.errorQubit===i){
                ctx.save();
                if(growth<1){ctx.beginPath();ctx.rect(x+30,306,50,50*growth);ctx.clip();}
                K.box(ctx,u,x+30,306,50,50,C.blue,10);K.content(ctx,u,'symbol','X',x+55,344,36,C.amberCore,'center');
                ctx.restore();
              }
            });
            K.content(ctx,r,'kind','physical',x,477,36,C.textDim,'center');
          }));
        });
        K.part(ctx,s,'syndrome','group',q=>{
          K.box(ctx,q,846,220,378,292,C.navy);K.content(ctx,q,'heading','Parity checks',872,269,36,C.tealLt);
          ['01','12'].forEach((pair,i)=>K.part(ctx,q,'check-'+pair,'row',r=>{
            const at=i?9.6:6.4,read=automatic?time>=at:m.syndromeRead,prefix='Z'+pair[0]+'Z'+pair[1]+' = ';
            replacement(ctx,r,'value',prefix+'?',prefix+(read?(m.syndrome[i]>0?'+1':'−1'):'?'),
              automatic?F.seg(time,at,at+.45):1,872,351+i*67,40);
          }));
          replacement(ctx,q,'record','Not read yet',(automatic?time>=9.6:m.syndromeRead)?'Recorded syndrome':'Not read yet',
            automatic?F.seg(time,9.6,10.05):1,872,477,36,C.textDim,false);
        });
        K.part(ctx,s,'procedure','row',q=>{
          const names=['Encode','An X error occurs','Read syndrome','Apply recovery'];
          replacement(ctx,q,'step',previous.errorQubit<0&&previous.step===1?'1: No error in this example':previous.step+': '+names[previous.step],
            m.errorQubit<0&&m.step===1?'1: No error in this example':m.step+': '+names[m.step],u,56,572,40,C.amberCore,false);
          replacement(ctx,q,'detail','Checks reveal the error location, not α or β.',
            m.step===3?'The same unknown α and β are preserved.':'Checks reveal the error location, not α or β.',
            m.step===3?u:1,56,624,36,C.text,false);
        });
        K.note(ctx,s,'Corrects one X error; phase (Z) errors are unprotected.');
        if(automatic){
          const errorX=185+248*Math.max(0,m.errorQubit);
          if(m.errorQubit>=0){
            EX.motion.mover(ctx,time,{start:1.2,end:2.8,path:[[82,300],[errorX+55,300]],label:'X'});
            EX.motion.arrival(ctx,F.seg(time,2.8,3.25),{x:errorX,y:370,r:58});
          }
          // Ancillas are omitted in this schematic; the token carries each
          // neighbouring parity comparison to its displayed readout in order.
          EX.motion.mover(ctx,time,{start:3.6,end:6.4,path:[[185,431],[433,431],[827,431],[827,337],[852,337]]});
          EX.motion.arrival(ctx,F.seg(time,6.4,6.85),{x:862,y:310,w:345,h:52});
          EX.motion.mover(ctx,time,{start:6.9,end:9.6,path:[[433,431],[681,431],[827,431],[827,404],[852,404]]});
          EX.motion.arrival(ctx,F.seg(time,9.6,10.05),{x:862,y:377,w:345,h:52});
          if(m.errorQubit>=0){
            EX.motion.mover(ctx,time,{start:10.4,end:13,path:[[817,404],[817,300],[errorX,300]],label:'X'});
            EX.motion.arrival(ctx,F.seg(time,13,13.45),{x:errorX,y:370,r:58});
          }
        }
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
