/* EXPLAIN.blockModes.draw(ctx,V,{p,t,labels,alpha,highlight,blocks,iv})
   model({blocks=[65,65,66,65,66,65],iv=23}) -> ECB and CBC of a toy permutation.
   E(x)=(197*x+123) mod 256 is deliberately NOT AES and NOT secure.
   Real ECB/CBC structure, 8-bit toy blocks. 2..6 blocks, values and IV 0..255.
   highlight selects one block, or t visits them. Equal values share markings.
   CBC uses XOR with previous ciphertext, with C0=IV. No padding/authentication. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  const encrypt=x=>(197*x+123)&255;
  function model(o={}){return H.result(()=>{
    const blocks=o.blocks===undefined?[65,65,66,65,66,65]:o.blocks,iv=o.iv===undefined?23:o.iv;
    H.require(Array.isArray(blocks)&&blocks.length>=2&&blocks.length<=6&&blocks.concat(iv).every(x=>Number.isInteger(x)&&x>=0&&x<=255),'Use 2 to 6 bytes and a byte IV.');
    const cbc=[],mixed=[];let prev=iv;
    for(const p of blocks){mixed.push(p^prev);prev=encrypt(p^prev);cbc.push(prev);}
    return {blocks:blocks.slice(),iv,ecb:blocks.map(encrypt),cbc,mixed};
  });}
  function draw(ctx,V,o={}){
    o=H.playback(o);
    if(!H.begin(ctx,V,o))return;const m=model(o),t=0,clock=o.clock;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Block cipher modes','Simplified: 8-bit toy permutation, not AES')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    const n=m.blocks.length,w=145,x=330,active=H.index(o.highlight,n,Math.min(2,n-1,Math.max(0,Math.floor((clock-1.3)/4.4))));
    const rows=[{name:'Plaintext',data:m.blocks,y:200},{name:'ECB',data:m.ecb,y:340},{name:'CBC',data:m.cbc,y:480}];
    rows.forEach((row,r)=>{ const _partC1579 = window.EXPLAIN.parts.begin(ctx, row.name.toLowerCase(), 'group', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,row.name,60,row.y+48)));
      row.data.forEach((value,i)=>{ const _partC1658 = window.EXPLAIN.parts.begin(ctx, 'block-'+(i+1), 'card', undefined); try {
        const xx=x+i*w,b=window.EXPLAIN.parts.progress(H.build(o,r*n+i,n*3));
        const start=1.3+i*4.4,at=start+(r===1?1:3.35),u=r===0||i>=3?1:H.easeAt(clock,at,.65);
        window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => {
          const draw=v=>H.tile(ctx,v,xx,row.y,115,78,b,r===0?C.tealDk:C.blue,false,t,38);
          H.replace(ctx,u,[xx,row.y,115,78],()=>draw(m.blocks[i]),()=>draw(value));
          if(r&&i<3)EX.motion.arrival(ctx,F.seg(clock,at,(at)+.3),[xx,row.y,115,78]);
        });
        // Eight small marks encode the real byte: same pattern iff same byte.
        H.bits(value).split('').forEach((bit,j)=>window.EXPLAIN.parts.part(ctx, 'bit-'+(j+1), 'cell', () => (window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,xx+8+j*12,row.y+86,9,9,F.mixHex(H.bits(m.blocks[i])[j]==='1'?C.amber:C.dusk,bit==='1'?C.amber:C.dusk,u),b))))));
        if(r===0)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[xx+57,302],[xx+57,326]],o,i,n)));
        if(r===2&&i<n-1)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.rail(ctx,[[xx+113,552],[xx+127,577],[xx+w+26,577],[xx+w+26,567]],C.amber)));
      } finally { window.EXPLAIN.parts.end(_partC1658); } });
    } finally { window.EXPLAIN.parts.end(_partC1579); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'IV = '+m.iv,60,574,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'ecb/block-'+(active+1), () => (H.label(ctx,o,'Equal blocks repeat in ECB',550,174)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'CBC: XOR plaintext with IV / previous ciphertext, then encrypt.',60,638)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'CBC needs an unpredictable IV; neither mode authenticates.',60,686)));
    // Three comparisons. ECB ignores its neighbour; CBC carries the IV or
    // previous ciphertext into XOR, then the mixed value into encryption.
    for(let i=0;i<Math.min(3,n);i++){
      const start=1.3+i*4.4,cx=x+i*w+57;
      EX.motion.mover(ctx,clock,{start:start,end:start+1,path:[[cx,278],[cx,340]]});
      EX.motion.mover(ctx,clock,{start:start+1.7,end:start+2.6,path:i?[[cx-w,558],[cx-w,600],[cx+65,600],[cx+65,300],[cx,278]]:
          [[210,562],[285,562],[285,300],[cx,278]],label:i?m.cbc[i-1]:m.iv});
      EX.motion.arrival(ctx,F.seg(clock,start+2.6,(start+2.6)+.3),[cx-57,200,115,78]);
      EX.motion.mover(ctx,clock,{start:start+2.6,end:start+3.35,path:[[cx,278],[cx+65,300],[cx+65,459],[cx,480]],label:i===0?m.mixed[i]:undefined});
    }
    H.end(ctx);
  }
  K.register('blockModes',{draw,model,encrypt});
})();

