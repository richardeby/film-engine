/* EXPLAIN.steganography.draw(ctx,V,{p,t,labels,alpha,highlight,character,channels,embed})
   encode({character='A',channels=[100,102,104,106,108,110,112,114]}) -> 8-bit
   ASCII byte, MSB-first payload bits, red-channel values before/after, decoded.
   embed 0..1 reveals replacement one pixel at a time; default=1.
   highlight 0..7 selects a pixel (default from t). Eight enlarged RGB swatches
   use exact (red,142,184); green/blue unchanged. One payload bit per red byte.
   Lossless RGB storage only; this does not write or read an image file. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function encode(o={}){return H.result(()=>{
    const character=String(o.character===undefined?'A':o.character),channels=o.channels===undefined?[100,102,104,106,108,110,112,114]:o.channels;
    H.require(character.length===1&&character.charCodeAt(0)>=32&&character.charCodeAt(0)<=126,'Use one printable ASCII character.');
    H.require(Array.isArray(channels)&&channels.length===8&&channels.every(n=>Number.isInteger(n)&&n>=0&&n<=255),'Provide exactly eight red-channel bytes.');
    const byte=character.charCodeAt(0),bits=H.bits(byte),after=channels.map((n,i)=>(n&254)|Number(bits[i]));
    return {character,byte,bits,before:channels.slice(),after,decoded:parseInt(after.map(n=>n&1).join(''),2)};
  });}
  function draw(ctx,V,o={}){
    o=H.playback(o);
    if(!H.begin(ctx,V,o))return;const m=encode(o),t=0,clock=o.clock,embed=K.unit(o.embed),active=H.index(o.highlight,8,7);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Steganography: pixel bits',m.error?'Least significant bit':m.character+' = '+m.byte+' = '+m.bits+' (ASCII; most significant bit first)')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Original red channel',65,183)));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,embed===1?'Encoded red channel':'Embedding red channel',715,183)));
    for(let i=0;i<8;i++){ const _partC1888 = window.EXPLAIN.parts.begin(ctx, 'pixel-'+(i+1), 'group', undefined); try {
      const yy=213+i*48,b=window.EXPLAIN.parts.progress(H.build(o,i,8)),value=embed>=(i+1)/8?m.after[i]:m.before[i];
      const at=2.65+i*1.55,u=H.easeAt(clock,at,.4);
      for(let k=0;k<2;k++){ const _partC2002 = window.EXPLAIN.parts.begin(ctx, k?'encoded':'original', 'group', undefined); try {
        const x=k?715:65,n=k?value:m.before[i];
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x,yy,38,36,'rgb('+(k?F.lerp(m.before[i],n,u):n)+',142,184)',b,null)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.replace(ctx,k?u:1,[x+48,yy-1,74,40],()=>F.label(ctx,String(m.before[i]),x+118,yy+29,1,{size:36,align:'right'}),()=>F.label(ctx,String(n),x+118,yy+29,1,{size:36,align:'right'}))));
        H.bits(n).split('').forEach((bit,j)=>{ const _partC2246 = window.EXPLAIN.parts.begin(ctx, 'bit-'+(j+1), 'cell', undefined); try {
          const xx=x+160+j*32;
          if(j===7)window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,xx-13,yy-1,27,40,k?C.tealDk:C.indigo,b)));
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.replace(ctx,k&&j===7?u:1,[xx-14,yy-1,28,40],()=>F.label(ctx,H.bits(m.before[i])[j],xx,yy+29,1,{size:36,align:'center',color:j===7?C.amber:C.text}),()=>F.label(ctx,bit,xx,yy+29,1,{size:36,align:'center',color:j===7?C.amber:C.text}))));
        } finally { window.EXPLAIN.parts.end(_partC2246); } });
      if(k)EX.motion.arrival(ctx,F.seg(clock,at,(at)+.3),[x+371,yy-1,27,40]);
      } finally { window.EXPLAIN.parts.end(_partC2002); } }
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[510,yy+18],[660,yy+18]],o,i,8)));
      EX.motion.mover(ctx,clock,{start:1.5+i*1.55,end:at,path:[[585,yy+18],[1099,yy+18]],label:m.bits[i]});
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,m.bits[i],585,yy+11,window.EXPLAIN.parts.progress(b),{size:36,align:'center',color:C.amber})));
    } finally { window.EXPLAIN.parts.end(_partC1888); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Each red byte changes by 0 or 1.',60,666)));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'pixel-8/encoded/bit-8', () => (H.callout(ctx,o,{x:1099,y:213+7*48+18,lx:750,ly:655,text:'Least significant bit'})));
    H.end(ctx);
  }
  K.register('steganography',{draw,encode});
})();
