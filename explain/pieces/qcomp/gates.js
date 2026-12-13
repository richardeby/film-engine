/* EXPLAIN.qcompGates.draw(ctx,V,{p,t,alpha,labels,highlight,example:0|1=0}).
   Two example pages, each shows X,H,Z,CNOT as four separate circuit snippets.
   evaluate(gate, realAmplitudes) -> {amplitudes,probabilities} or {error}.
   Inputs must be normalized arrays of length 2 (X/H/Z) or 4 (CNOT).
   Top CNOT wire is the first/most-significant bit; basis 00,01,10,11.
   t breathes highlights only. Parts: x,h,z,cnot each own wire/input/gate/output;
   CNOT owns control/link/target. plus-state is (|0>+|1>)/sqrt(2), minus flips +.
   These gates alone are NOT a universal gate set. Real examples, no noise.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,F=window.FLAT,C=F.C,R=EX.kit;
  function evaluate(gate,a){
    const n=gate==='CNOT'?4:2;
    if(!['X','H','Z','CNOT'].includes(gate)||!Array.isArray(a)||a.length!==n||a.some(v=>!Number.isFinite(v))||Math.abs(a.reduce((s,v)=>s+v*v,0)-1)>1e-9)return {error:'Use a normalized real state and X, H, Z or CNOT.'};
    let b;if(gate==='X')b=[a[1],a[0]];else if(gate==='Z')b=[a[0],-a[1]];else if(gate==='H')b=[(a[0]+a[1])/Math.SQRT2,(a[0]-a[1])/Math.SQRT2];else b=[a[0],a[1],a[3],a[2]];
    return {amplitudes:b,probabilities:b.map(v=>v*v)};
  }
  function draw(ctx,V,o={}){
    o=o||{};const time=16*R.unit(o.p,1),s=K.begin(ctx,V,{...o,p:1});try{
      const alt=o.example===1;
      K.header(ctx,s,'Gates change amplitudes','Four separate circuits • left to right • ideal operations');
      const data=alt?[
        ['x','X','|1⟩','|0⟩','Swap amplitudes'],['h','H','|+⟩','|0⟩','H undoes H'],['z','Z','|−⟩','|+⟩','Reverse the |1⟩ sign'],['cnot','CNOT','|00⟩','|00⟩','Control 0: target stays']
      ]:[
        ['x','X','|0⟩','|1⟩','Swap amplitudes'],['h','H','|0⟩','|+⟩','P(0) = P(1) = 50%'],['z','Z','|+⟩','|−⟩','Same Z probabilities'],['cnot','CNOT','|10⟩','|11⟩','Control 1: flip target']
      ];
      data.forEach((row,i)=>K.part(ctx,s,row[0],'row',q=>{
        const y=192+i*119;
        K.box(ctx,q,56,y-41,1168,100,C.navy,15);
        K.content(ctx,q,'name',row[1],80,y+12,40,C.tealLt);
        K.content(ctx,q,'input',row[2],255,y+12,40,C.text,'center');
        K.part(ctx,q,'wire','edge',r=>{
          K.line(ctx,r,[[319,y],[550,y]],C.blueLt,3);
          if(i===3)K.line(ctx,r,[[319,y+38],[550,y+38]],C.blueLt,3);
        });
        if(i===3)K.cnot(ctx,q,'gate',430,y,y+38);else K.gate(ctx,q,'gate',row[1],430,y);
        const start=1.1+i*3.35,arrive=start+2.55,growth=F.smooth(F.seg(time,arrive,arrive+.5));
        // not yet in EXPLAIN.kit: reveal a computed glyph at full font size
        // by clipping its result slot, without fading the finished diagram.
        if(growth>0){
          ctx.save();
          if(growth<1){ctx.beginPath();ctx.rect(560,y-34,120,60*growth);ctx.clip();}
          K.content(ctx,q,'output',row[3],620,y+12,40,C.amberCore,'center');
          ctx.restore();
        }
        K.content(ctx,q,'effect',row[4],720,y+12,36,C.textDim);
        EX.motion.mover(ctx,time,{start,end:start+1.05,path:[[319,y],[382,y]]});
        EX.motion.arrival(ctx,F.seg(time,start+1.05,start+1.45),{x:396,y:y-34,w:68,h:i===3?97:68});
        EX.motion.mover(ctx,time,{start:start+1.45,end:arrive,
          path:[[495,y],[550,y],[620,y+42]],label:row[3]});
        EX.motion.arrival(ctx,F.seg(time,arrive,arrive+.5),{x:560,y:y-34,w:120,h:60});
      }));
      K.content(ctx,s,'definition','|±⟩ = (|0⟩ ± |1⟩)/√2',56,638,36,C.textDim);
      K.note(ctx,s,'CNOT: top wire is the control; bottom wire is the target.');
    }finally{ctx.restore();}
  }
  R.register('qcompGates',{draw,evaluate});
})();
