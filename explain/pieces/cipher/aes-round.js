/* EXPLAIN.aesRound.draw(ctx,V,{p,t,labels,alpha,highlight,input,roundKey,step})
   round({input,roundKey}) -> input + outputs of all 4 operations, 16 bytes each.
   Inputs are 32 hex digits or 16 byte arrays, in AES column-major order.
   Default: AES-128 FIPS example, round 1 (after initial AddRoundKey).
   step 0..3 selects SubBytes/ShiftRows/MixColumns/AddRoundKey; highlight 0..15
   selects a byte. Layout is schematic; numbers are computed AES bytes.
   No key schedule, initial AddRoundKey, final-round variant, or full cipher. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function mul(a,b){let r=0;for(let i=0;i<8;i++){if(b&1)r^=a;a=((a<<1)^((a&128)?0x11b:0))&255;b>>=1;}return r;}
  function power(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
  const rot=(v,n)=>((v<<n)|(v>>(8-n)))&255;
  const SBOX=Array.from({length:256},(_,i)=>{const x=i?power(i,254):0;return x^rot(x,1)^rot(x,2)^rot(x,3)^rot(x,4)^0x63;});
  function bytes(v){
    if(typeof v==='string'){H.require(/^[a-fA-F0-9]{32}$/.test(v),'AES input needs exactly 32 hex digits.');return v.match(/../g).map(h=>parseInt(h,16));}
    H.require(Array.isArray(v)&&v.length===16&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=255),'AES input needs exactly 16 bytes.');return v.slice();
  }
  function round(o={}){return H.result(()=>{
    const input=bytes(o.input===undefined?'00102030405060708090a0b0c0d0e0f0':o.input);
    const key=bytes(o.roundKey===undefined?'d6aa74fdd2af72fadaa678f1d6ab76fe':o.roundKey);
    const sub=input.map(b=>SBOX[b]),shift=Array.from({length:16},(_,i)=>sub[4*((Math.floor(i/4)+i%4)%4)+i%4]),mix=[];
    for(let c=0;c<4;c++){const a=shift.slice(c*4,c*4+4);for(let r=0;r<4;r++)mix.push(mul(a[r],2)^mul(a[(r+1)%4],3)^a[(r+2)%4]^a[(r+3)%4]);}
    return {input,key,states:[sub,shift,mix,mix.map((b,i)=>b^key[i])]};
  });}
  function draw(ctx,V,o={}){
    o=H.playback(o);
    if(!H.begin(ctx,V,o))return;const m=round(o),t=0,clock=o.clock;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'AES round','Simplified layout; exact bytes for one ordinary round')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    const names=['SubBytes','ShiftRows','MixColumns','AddRoundKey'],xs=[65,365,665,965],step=H.index(o.step,4,Math.min(3,Math.max(0,Math.floor((clock-1.3)/3.2)))),h=H.index(o.highlight,16,5);
    for(let k=0;k<4;k++){ const _partC2309 = window.EXPLAIN.parts.begin(ctx, ['sub-bytes','shift-rows','mix-columns','add-round-key'][k], 'card', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,names[k],xs[k]+102,215,{align:'center',color:k===step?C.amber:C.text})));
      for(let i=0;i<16;i++){ const _partC2430 = window.EXPLAIN.parts.begin(ctx, 'byte-'+(i%4+1)+'-'+(Math.floor(i/4)+1), 'cell', undefined); try {
        const r=i%4,c=Math.floor(i/4),lit=k===step&&(k===1?r===h%4:k===2?c===Math.floor(h/4):i===h);
        window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => {
          const u=H.easeAt(clock,2.9+k*3.2,.95),y=256+r*61;
          const draw=value=>H.tile(ctx,H.hex(value),xs[k]+c*51,y,47,55,1,k%2?C.blue:C.tealDk,false,t,36);
          // One downward sweep through the receiving grid, with exact bytes.
          H.replace(ctx,F.clamp((244*u-r*61)/55),[xs[k]+c*51,y,47,55],
            ()=>draw((k?m.states[k-1]:m.input)[i]),()=>draw(m.states[k][i]));
        });
      } finally { window.EXPLAIN.parts.end(_partC2430); } }
      EX.motion.arrival(ctx,F.seg(clock,2.9+k*3.2,(2.9+k*3.2)+.3),[xs[k],256,200,238]);
      EX.motion.mover(ctx,clock,{start:1.3+k*3.2,end:2.9+k*3.2,path:k?[[xs[k-1]+102,495],[xs[k-1]+235,495],[xs[k-1]+235,240],[xs[k]+102,240],[xs[k]+102,256]]:[[xs[k],240],[xs[k]+102,240],[xs[k]+102,256]]});
      if(k<3)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[xs[k]+215,365],[xs[k+1]-20,365]],o,k,3)));
    } finally { window.EXPLAIN.parts.end(_partC2309); } }
    const descriptions=['Nonlinear substitution of every byte.','Rows shift left by 0, 1, 2, 3 positions.','Each column mixes in a finite field.','XOR each byte with the round key.'];
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', ['sub-bytes','shift-rows','mix-columns','add-round-key'][step], () => (H.replace(ctx,H.easeAt(clock,1.3+step*3.2,.5),[60,535,1160,55],()=>H.label(ctx,o,descriptions[Math.max(0,step-1)],60,578),()=>H.label(ctx,o,descriptions[step],60,578))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Initial key XOR omitted here; final round omits MixColumns.',60,675)));
    H.end(ctx);
  }
  K.register('aesRound',{draw,round,SBOX,mul});
})();
