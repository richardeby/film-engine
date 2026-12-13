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
    const time=o.clock,n=rows[0].length;
    // Two deliberate pairings teach XOR; the remaining columns run faster.
    // The whole plate is present, but an empty result slot is not a result.
    const weights=Array.from({length:n},(_,i)=>i<2?2.9:1.8);
    const total=weights.reduce((a,b)=>a+b,0);
    const beats=weights.map((w,i)=>({start:1.1+13*weights.slice(0,i).reduce((a,b)=>a+b,0)/total,span:13*w/total}));
    rows.forEach((bits,r)=>window.EXPLAIN.parts.part(ctx,String(['plaintext','key','ciphertext'][r]),'group',()=> (H.item(ctx,640,222+r*104,window.EXPLAIN.parts.progress(H.part(o,r,3)),()=>{
      H.box(ctx,-592,-44,1184,88,C.ink);
       H.text(ctx,names[r],-560,13);
      const dx=Math.min(96,700/bits.length),left=180-(bits.length-1)*dx/2;
      for(let i=0;i<bits.length;i++){ const _part1377=window.EXPLAIN.parts.begin(ctx,String('bit-'+(i+1)),'cell');try{
        const x=left+i*dx;
        H.box(ctx,x-27,-33,54,66,H.on(o,i)?C.teal:C.navy,H.on(o,i)?C.coral:undefined);
        const {start,span}=beats[i],paired=start+span*.28,arrival=start+span*.72;
        const growth=F.smooth(F.seg(time,arrival,arrival+.4));
        // Clip a full-size glyph into the slot; no pre-existing ciphertext,
        // opacity reveal, or undersized text. Final ink is exactly unchanged.
        if(r!==2||growth>0){
          ctx.save();
          if(r===2&&growth<1){ctx.beginPath();ctx.rect(x-27,-33,54,66*growth);ctx.clip();}
          H.text(ctx,bits[i],x,15,1,{size:44,align:'center',color:r===1?C.amber:C.text});
          ctx.restore();
        }
        EX.motion.arrival(ctx,F.seg(time,r===2?arrival:paired,(r===2?arrival:paired)+.3),[x-27,-33,54,66]);
      }finally{window.EXPLAIN.parts.end(_part1377);}}
    }))));
    const dx=Math.min(96,700/m.length),left=820-(m.length-1)*dx/2;
    for(let i=0;i<m.length;i++){
      const x=left+i*dx,{start,span}=beats[i];
      window.EXPLAIN.parts.fragment(ctx,'ciphertext/bit-'+(i+1),'cell','ciphertext',()=>{
        // The token runs alongside the two readable input bits, pauses for
        // their pairing, then carries their XOR value into the empty slot.
        EX.motion.mover(ctx,time,{start:start,end:start+span*.28,path:[[x+38,222],[x+38,326]]});
        EX.motion.mover(ctx,time,{start:start+span*.28,end:start+span*.44,path:[[x+38,326],[x+38,326]]});
        EX.motion.mover(ctx,time,{start:start+span*.44,end:start+span*.72,path:[[x+38,326],[x,397]],label:rows[2][i]});
      });
    }
    if(o.labels){
      H.text(ctx,'XOR: same bits → 0; different bits → 1',76,521,o.p,{color:C.blueLt});
      H.text(ctx,'Uniform random • secret • as long as the message',76,576,o.p);
      H.text(ctx,'Used once • independent of the message',76,623,o.p);
    }
    H.note(ctx,o,'Every possible plaintext has an equally likely key for this ciphertext.');
  },{xor});
})();
