/* EXPLAIN.vigenere.draw(ctx,V,{p,t,labels,alpha,highlight,text,key})
   make({text='ATTACKATDAWN',key='LEMON'}) computes repeated-key encryption.
   encrypt(text,key), decrypt(text,key) return A-Z strings (invalid key throws).
   Full 26x26 tabula recta uses small data glyphs; selected lookup is enlarged.
   Key chooses row, plaintext chooses column. highlight selects a text index. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function transform(text,key,direction) {
    text=H.letters(text);key=H.letters(key);H.require(key.length>0,'Key needs at least one A-Z letter.');
    return Array.from(text,(c,i)=>H.AZ[F.mod(H.AZ.indexOf(c)+direction*H.AZ.indexOf(key[i%key.length]),26)]).join('');
  }
  const encrypt=(text,key)=>transform(text,key,1),decrypt=(text,key)=>transform(text,key,-1);
  function make(o={}) { return H.result(()=>{
    const text=H.letters(o.text===undefined?'ATTACKATDAWN':o.text),key=H.letters(o.key===undefined?'LEMON':o.key);
    H.require(text.length>0,'Enter at least one A-Z letter.');
    const cipher=encrypt(text,key);return {text,key,cipher,repeated:Array.from(text,(_,i)=>key[i%key.length]).join('')};
  }); }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;const m=make(o),t=K.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Vigenere cipher','Tabula recta: key row + plaintext column')));
    if(m.error||m.text.length>18||m.key.length>12){H.error(ctx,o,m.error||'View: text <= 18 letters; key <= 12.');H.end(ctx);return;}
    if(![m.text,m.repeated,m.cipher].every(s=>H.fits(ctx,s,550))){H.error(ctx,o,'Use a shorter text for this view.');H.end(ctx);return;}
    const k=H.index(o.highlight,m.text.length,Math.floor(t*0.5)%m.text.length),r=H.AZ.indexOf(m.repeated[k]),c=H.AZ.indexOf(m.text[k]);
    const x=79,y=171,cell=18;
    for(let i=0;i<26;i++) { const _partC1837 = window.EXPLAIN.parts.begin(ctx, 'key-'+H.AZ[i], 'group', undefined); try {
      const b=window.EXPLAIN.parts.progress(H.build(o,i,26));
      window.EXPLAIN.parts.fragment(ctx, 'plain-axis-'+H.AZ[i], 'label', null, () => (F.label(ctx,H.AZ[i],x+i*cell+9,y-10,window.EXPLAIN.parts.progress(b),{size:17,align:'center',color:i===c?C.amber:C.textDim})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,H.AZ[i],x-18,y+i*cell+14,window.EXPLAIN.parts.progress(b),{size:17,align:'center',color:i===r?C.amber:C.textDim})));
      for(let j=0;j<26;j++) { const _partC2101 = window.EXPLAIN.parts.begin(ctx, 'plain-'+H.AZ[j], 'cell', undefined); try {
        const hit=i===r&&j===c,band=i===r||j===c;
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x+j*cell,y+i*cell,17,17,hit?C.teal:band?C.dusk:C.navy,b,hit?C.amber:null)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,H.AZ[(i+j)%26],x+j*cell+8.5,y+i*cell+13,window.EXPLAIN.parts.progress(b),{size:15,align:'center',color:hit?C.amberCore:band?C.text:C.textDim})));
      } finally { window.EXPLAIN.parts.end(_partC2101); } }
    } finally { window.EXPLAIN.parts.end(_partC1837); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "lookup-counter") ? H.label(ctx,o,'Lookup '+(k+1)+' of '+m.text.length,660,185,{color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.fragment(ctx, "key", 'card', null, () => (H.tile(ctx,m.repeated[k],665,220,90,80,window.EXPLAIN.parts.progress(H.build(o,0,3)),C.tealDk,true,t)));
    window.EXPLAIN.parts.fragment(ctx, "plain", 'card', null, () => (H.tile(ctx,m.text[k],865,220,90,80,window.EXPLAIN.parts.progress(H.build(o,1,3)),C.blue,true,t)));
    window.EXPLAIN.parts.fragment(ctx, "cipher", 'card', null, () => (H.tile(ctx,m.cipher[k],1065,220,90,80,window.EXPLAIN.parts.progress(H.build(o,2,3)),C.teal,true,t)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'+',808,274)));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'=',1008,274)));
    window.EXPLAIN.parts.fragment(ctx, "key", 'card', null, () => (H.label(ctx,o,'key',710,347,{align:'center'})));window.EXPLAIN.parts.fragment(ctx, "plain", 'card', null, () => (H.label(ctx,o,'plain',910,347,{align:'center'})));window.EXPLAIN.parts.fragment(ctx, "cipher", 'card', null, () => (H.label(ctx,o,'cipher',1110,347,{align:'center'})));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'key-'+H.AZ[r]+'/plain-'+H.AZ[c], () => (H.callout(ctx,o,{x:x+c*cell+9,y:y+r*cell+9,lx:660,ly:420,text:m.repeated[k]+' + '+m.text[k]+' = '+m.cipher[k]})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Key: '+m.key,660,490)));
    // Long examples wrap without shrinking the teaching labels.
    const lines=[m.text,m.repeated,m.cipher];
    lines.forEach((s,i)=>window.EXPLAIN.parts.part(ctx, ['plaintext','repeated-key','ciphertext'][i], 'row', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,s,660,544+i*48,window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(H.build(o,i,3))),{size:36,color:i===1?C.amber:C.text}))))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'A = 0 ... Z = 25; addition modulo 26.',60,687)));
    H.end(ctx);
  }
  K.register('vigenere',{draw,make,encrypt,decrypt});
})();
