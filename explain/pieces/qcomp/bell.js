/* EXPLAIN.qcompBell.draw(ctx,V,{p,t,alpha,labels,highlight,step:0|1|2}).
   step defaults to floor(max(0,t)/2), holds at 2: |00>, H on q0, CNOT q0->q1.
   model(o) returns exact real amplitudes and Z probabilities in 00,01,10,11
   order. q0 is top/MSB. States switch at completed gates, no fake interpolated
   quantum evolution. Parts: circuit/{wire-q0,wire-q1,h,cnot,cursor}, state,
   outcomes/{outcome-00,...}, correlation, title, note. Cursor is an editorial
   circuit-position marker, not a particle. Correlated Z results alone do not
   establish entanglement; the coherent state equation specifies this Bell pair.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,C=window.FLAT.C,R=EX.kit;
  function model(o={}){
    o=o||{};const step=K.stage(o,3),a=step===0?[1,0,0,0]:step===1?[Math.SQRT1_2,0,Math.SQRT1_2,0]:[Math.SQRT1_2,0,0,Math.SQRT1_2];
    return {step,amplitudes:a,probabilities:a.map(v=>v*v),equation:['|00⟩','(|00⟩ + |10⟩)/√2','(|00⟩ + |11⟩)/√2'][step]};
  }
  function draw(ctx,V,o={}){
    const s=K.begin(ctx,V,o);try{const m=model(o);
      K.header(ctx,s,'Build a Bell pair','Start |00⟩ → H on q0 → CNOT, controlled by q0');
      K.part(ctx,s,'circuit','group',q=>{
        [0,1].forEach(i=>K.part(ctx,q,'wire-q'+i,'edge',r=>{
          const y=226+110*i;K.line(ctx,r,[[190,y],[1120,y]],C.blueLt,4);
          K.content(ctx,r,'input','q'+i+'  |0⟩',56,y+12,36);
        }));
        K.gate(ctx,q,'h','H',440,226);K.cnot(ctx,q,'cnot',780,226,336);
        K.part(ctx,q,'cursor','mark',r=>{
          const x=[260,590,1030][m.step];K.line(ctx,r,[[x,180],[x,371]],C.amber,3,[6,8]);
          K.content(ctx,r,'step',['Start','After H','After CNOT'][m.step],x,414,36,C.amberCore,'center');
        });
      });
      K.part(ctx,s,'state','region',q=>K.content(ctx,q,'equation','|ψ⟩ = '+m.equation,640,477,44,C.text,'center'));
      K.part(ctx,s,'outcomes','group',q=>m.probabilities.forEach((v,i)=>K.part(ctx,q,'outcome-'+i.toString(2).padStart(2,'0'),'bar',r=>{
        const x=56+i*300;K.box(ctx,r,x,510,268,26,C.ink,8);if(v>0)K.box(ctx,r,x,510,268*v,26,C.teal,8);
        K.content(ctx,r,'value',i.toString(2).padStart(2,'0')+'   '+K.percent(v),x+134,580,38,C.text,'center');
      })));
      K.part(ctx,s,'correlation','row',q=>K.text(ctx,q,'detail',m.step===2?'Random local bits; matching Z results; no instant messaging.':m.step===1?'Only q0 is in superposition; q1 is still |0⟩.':'Both qubits start in the definite state |0⟩.',56,631,36,C.amberCore));
      K.note(ctx,s,'Joint Z probabilities after ideal coherent preparation.');return m;
    }finally{ctx.restore();}
  }
  R.register('qcompBell',{draw,model});
})();
