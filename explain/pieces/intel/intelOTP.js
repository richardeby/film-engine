/* EXPLAIN.intelOTP.draw(ctx,V,{p,t,labels,highlight,message,key,mode,title})
   Equal binary strings, 1..10 bits for display. Default: 101100 XOR 011010.
   mode: 'encrypt' or 'decrypt'; highlight: bit index. xor(a,b) -> string or null.
   The visible fixed example key is NOT secret or randomly generated. Bits remain with labels=false. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  const xor=(a,b)=>typeof a==='string'&&typeof b==='string'&&/^[01]+$/.test(a)&&/^[01]+$/.test(b)&&a.length===b.length
    ?Array.from(a,(v,i)=>String(Number(v)^Number(b[i]))).join(''):null;
  H.register('intelOTP',(ctx,o)=>{
    const m=o.message===undefined?'101100':o.message,k=o.key===undefined?'011010':o.key,c=xor(m,k);
    H.heading(ctx,o,'One-time pad: perfect secrecy','Only when every condition below holds');
    if(c===null||m.length>10){if(o.labels)H.lines(ctx,['Supply equal binary strings','of 1–10 bits for this view.'],90,300,o.p);return;}
    const dec=o.mode==='decrypt',rows=[dec?c:m,k,dec?m:c],names=[dec?'Ciphertext':'Plaintext','Key (example)',dec?'Plaintext':'Ciphertext'];
    rows.forEach((bits,r)=>window.EXPLAIN.parts.part(ctx,String(['plaintext','key','ciphertext'][r]),'group',()=> (H.item(ctx,640,222+r*104,window.EXPLAIN.parts.progress(H.part(o,r,3)),()=>{
      H.box(ctx,-592,-44,1184,88,C.ink);
       H.text(ctx,names[r],-560,13);
      const dx=Math.min(96,700/bits.length),left=180-(bits.length-1)*dx/2;
      for(let i=0;i<bits.length;i++){ const _part1377=window.EXPLAIN.parts.begin(ctx,String('bit-'+(i+1)),'cell');try{
        const x=left+i*dx;
        H.box(ctx,x-27,-33,54,66,H.on(o,i)?C.teal:C.navy,H.on(o,i)?C.coral:undefined);
        H.text(ctx,bits[i],x,15,1,{size:44,align:'center',color:r===1?C.amber:C.text});
      }finally{window.EXPLAIN.parts.end(_part1377);}}
    }))));
    if(o.labels){
      H.text(ctx,'XOR: same bits → 0; different bits → 1',76,521,o.p,{color:C.blueLt});
      H.text(ctx,'Uniform random • secret • as long as the message',76,576,o.p);
      H.text(ctx,'Used once • independent of the message',76,623,o.p);
    }
    H.note(ctx,o,'Every possible plaintext has an equally likely key for this ciphertext.');
  },{xor});
})();
