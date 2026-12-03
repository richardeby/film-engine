/* EXPLAIN.blockModes.draw(ctx,V,{p,t,labels,alpha,highlight,blocks,iv})
   model({blocks=[65,65,66,65,66,65],iv=23}) -> ECB and CBC of a toy permutation.
   E(x)=(197*x+123) mod 256 is deliberately NOT AES and NOT secure.
   Real ECB/CBC structure, 8-bit toy blocks. 2..6 blocks, values and IV 0..255.
   highlight selects one block, or t visits them. Equal values share markings.
   CBC uses XOR with previous ciphertext, with C0=IV. No padding/authentication. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit;
  const encrypt=x=>(197*x+123)&255;
  function model(o={}){return H.result(()=>{
    const blocks=o.blocks===undefined?[65,65,66,65,66,65]:o.blocks,iv=o.iv===undefined?23:o.iv;
    H.require(Array.isArray(blocks)&&blocks.length>=2&&blocks.length<=6&&blocks.concat(iv).every(x=>Number.isInteger(x)&&x>=0&&x<=255),'Use 2 to 6 bytes and a byte IV.');
    const cbc=[],mixed=[];let prev=iv;
    for(const p of blocks){mixed.push(p^prev);prev=encrypt(p^prev);cbc.push(prev);}
    return {blocks:blocks.slice(),iv,ecb:blocks.map(encrypt),cbc,mixed};
  });}
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;const m=model(o),t=H.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Block cipher modes','Simplified: 8-bit toy permutation, not AES')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    const n=m.blocks.length,w=145,x=330,active=H.index(o.highlight,n,Math.floor(t*0.5)%n);
    const rows=[{name:'Plaintext',data:m.blocks,y:200},{name:'ECB',data:m.ecb,y:340},{name:'CBC',data:m.cbc,y:480}];
    rows.forEach((row,r)=>{ const _partC1579 = window.EXPLAIN.parts.begin(ctx, row.name.toLowerCase(), 'group', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,row.name,60,row.y+48)));
      row.data.forEach((value,i)=>{ const _partC1658 = window.EXPLAIN.parts.begin(ctx, 'block-'+(i+1), 'card', undefined); try {
        const xx=x+i*w,b=window.EXPLAIN.parts.progress(H.build(o,r*n+i,n*3));
        window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => (H.tile(ctx,value,xx,row.y,115,78,b,r===0?C.tealDk:C.blue,i===active,t,38)));
        // Eight small marks encode the real byte: same pattern iff same byte.
        H.bits(value).split('').forEach((bit,j)=>window.EXPLAIN.parts.part(ctx, 'bit-'+(j+1), 'cell', () => (window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,xx+8+j*12,row.y+86,9,9,bit==='1'?C.amber:C.dusk,b))))));
        if(r===0)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[xx+57,302],[xx+57,326]],o,i,n)));
        if(r===2&&i<n-1)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[xx+113,552],[xx+127,577],[xx+w+26,577],[xx+w+26,567]],window.EXPLAIN.parts.progress(F.ease.out(b)),{color:C.amber,width:2,head:6,smooth:false})));
      } finally { window.EXPLAIN.parts.end(_partC1658); } });
    } finally { window.EXPLAIN.parts.end(_partC1579); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'IV = '+m.iv,60,574,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'ecb/block-'+(active+1), () => (H.callout(ctx,o,{x:x+active*w+57,y:340,lx:550,ly:174,text:'Equal blocks repeat in ECB'})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'CBC: XOR plaintext with IV / previous ciphertext, then encrypt.',60,638)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'CBC needs an unpredictable IV; neither mode authenticates.',60,686)));
    H.end(ctx);
  }
  H.register('blockModes',{draw,model,encrypt});
})();
