/* EXPLAIN.substitution.draw(ctx,V,{p,t,labels,alpha,highlight,text,shift,alphabet})
   make({text='ATTACK',shift=3,alphabet}) -> normalized text, cipher, permutation.
   A-Z only; alphabet optionally supplies a complete substitution permutation.
   draw shows up to 12 letters. highlight is a zero-based letter index; if omitted,
   t visits the letters. A Caesar shift is the default, not the only substitution. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, C=F.C, H=EX.cipherKit,K=EX.kit;
  function make(o={}) { return H.result(()=>{
    const text=H.letters(o.text===undefined?'ATTACK':o.text);
    const shift=F.mod(Math.floor(K.num(o.shift,3)),26);
    const alphabet=o.alphabet===undefined?H.AZ.slice(shift)+H.AZ.slice(0,shift):H.letters(o.alphabet);
    H.require(alphabet.length===26 && new Set(alphabet).size===26,'Alphabet must be an A-Z permutation.');
    H.require(text.length>0,'Enter at least one A-Z letter.');
    return {text,alphabet,shift,cipher:Array.from(text,c=>alphabet[H.AZ.indexOf(c)]).join(''),caesar:o.alphabet===undefined};
  }); }
  function draw(ctx,V,o={}) {
    o=H.playback(o);
    if(!H.begin(ctx,V,o)) return;
    const m=make(o), t=0, clock=o.clock;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Substitution',m.caesar?'Caesar example: shift '+m.shift+' places':'One fixed alphabet permutation')));
    if(m.error || m.text.length>12) { H.error(ctx,o,m.error||'Use at most 12 letters in this view.'); H.end(ctx); return; }
    const n=m.text.length, w=Math.min(86,1020/n), x=(1280-n*w)/2;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Plaintext',60,190))); window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Ciphertext',60,490)));
    // Visit every slot, saving the repeated first letter for the last proof.
    // ATTACK therefore demonstrates A, T, T, C, K, A with one fixed mapping.
    const visits=Array.from({length:n},(_,i)=>i),repeat=m.text.indexOf(m.text[0],1);
    if(repeat>=0)visits.push(...visits.splice(repeat,1));
    const span=12.6/n,starts=visits.map((_,i)=>1.2+i*span);
    const round=Math.min(n-1,Math.max(0,Math.floor((clock-1.2)/span)));
    const active=H.index(o.highlight,n,visits[round]);
    for(let i=0;i<n;i++) { const _partC1654 = window.EXPLAIN.parts.begin(ctx, 'letter-'+(i+1), 'group', undefined); try {
      const b=window.EXPLAIN.parts.progress(H.build(o,i,n)), xx=x+i*w;
      window.EXPLAIN.parts.part(ctx, 'plaintext', 'card', () => (H.tile(ctx,m.text[i],xx,220,w-9,76,b,C.tealDk,false,t)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[xx+(w-9)/2,311],[xx+(w-9)/2,388]],o,i,n)));
      window.EXPLAIN.parts.part(ctx, 'ciphertext', 'card', () => {
        const visit=visits.indexOf(i),at=starts[visit]+span*.74;
        const u=H.easeAt(clock,at,span*.22);
        H.replace(ctx,u,[xx,405,w-9,76],
          ()=>H.tile(ctx,'',xx,405,w-9,76,b,C.blue,false,t),
          ()=>H.tile(ctx,m.cipher[i],xx,405,w-9,76,b,C.blue,false,t));
        EX.motion.arrival(ctx,F.seg(clock,at,(at)+.3),[xx,405,w-9,76]);
      });
      visits.forEach((letter,j)=>{if(i===letter){
        const cx=xx+(w-9)/2;
        EX.motion.mover(ctx,clock,{start:starts[j],end:starts[j]+span*.34,path:[[cx,296],[cx,349]]});
        EX.motion.mover(ctx,clock,{start:starts[j]+span*.34,end:starts[j]+span*.74,path:[[cx,349],[cx,405]],label:m.cipher[i]});
      }});
    } finally { window.EXPLAIN.parts.end(_partC1654); } }
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'letter-'+(active+1), () => (H.replace(ctx,H.easeAt(clock,starts[round],.5),[70,545,1100,60],()=>H.label(ctx,o,m.text[visits[Math.max(0,round-1)]]+' maps to '+m.cipher[visits[Math.max(0,round-1)]],70,590),()=>H.label(ctx,o,m.text[active]+' maps to '+m.cipher[active],70,590))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Same letter, same replacement; positions stay fixed.',60,674)));
    H.end(ctx);
  }
  K.register('substitution',{draw,make});
})();
