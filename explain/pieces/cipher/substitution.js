/* EXPLAIN.substitution.draw(ctx,V,{p,t,labels,alpha,highlight,text,shift,alphabet})
   make({text='ATTACK',shift=3,alphabet}) -> normalized text, cipher, permutation.
   A-Z only; alphabet optionally supplies a complete substitution permutation.
   draw shows up to 12 letters. highlight is a zero-based letter index; if omitted,
   t visits the letters. A Caesar shift is the default, not the only substitution. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, C=F.C, H=EX.cipherKit;
  function make(o={}) { return H.result(()=>{
    const text=H.letters(o.text===undefined?'ATTACK':o.text);
    const shift=F.mod(Math.floor(H.num(o.shift,3)),26);
    const alphabet=o.alphabet===undefined?H.AZ.slice(shift)+H.AZ.slice(0,shift):H.letters(o.alphabet);
    H.require(alphabet.length===26 && new Set(alphabet).size===26,'Alphabet must be an A-Z permutation.');
    H.require(text.length>0,'Enter at least one A-Z letter.');
    return {text,alphabet,shift,cipher:Array.from(text,c=>alphabet[H.AZ.indexOf(c)]).join(''),caesar:o.alphabet===undefined};
  }); }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    const m=make(o), t=H.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Substitution',m.caesar?'Caesar example: shift '+m.shift+' places':'One fixed alphabet permutation')));
    if(m.error || m.text.length>12) { H.error(ctx,o,m.error||'Use at most 12 letters in this view.'); H.end(ctx); return; }
    const n=m.text.length, w=Math.min(86,1020/n), x=(1280-n*w)/2;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Plaintext',60,190))); window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Ciphertext',60,490)));
    const active=H.index(o.highlight,n,Math.floor(t*0.7)%n);
    for(let i=0;i<n;i++) { const _partC1654 = window.EXPLAIN.parts.begin(ctx, 'letter-'+(i+1), 'group', undefined); try {
      const b=window.EXPLAIN.parts.progress(H.build(o,i,n)), xx=x+i*w;
      window.EXPLAIN.parts.part(ctx, 'plaintext', 'card', () => (H.tile(ctx,m.text[i],xx,220,w-9,76,b,C.tealDk,i===active,t)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[xx+(w-9)/2,311],[xx+(w-9)/2,388]],o,i,n)));
      window.EXPLAIN.parts.part(ctx, 'ciphertext', 'card', () => (H.tile(ctx,m.cipher[i],xx,405,w-9,76,b,C.blue,i===active,t)));
    } finally { window.EXPLAIN.parts.end(_partC1654); } }
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'letter-'+(active+1), () => (H.callout(ctx,o,{x:x+active*w+(w-9)/2,y:405,lx:70,ly:590,text:m.text[active]+' maps to '+m.cipher[active]})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Same letter, same replacement; positions stay fixed.',60,674)));
    H.end(ctx);
  }
  H.register('substitution',{draw,make});
})();
