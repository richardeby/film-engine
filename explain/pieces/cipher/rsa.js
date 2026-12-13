/* EXPLAIN.rsa.draw(ctx,V,{p,t,labels,alpha,highlight,primeP,primeQ,e,message,mode})
   calculate({primeP=61,primeQ=53,e=17,message=65}) -> n,phi,d,c,decrypted.
   Primes <=997, distinct; e coprime to phi, 1<e<phi; 0<=message<n.
   mode='encrypt'|'decrypt'; highlight 0..2 selects the current data-flow box.
   Exact integer modular arithmetic. Textbook raw RSA; no encoding or padding;
   deliberately insecure small numbers. Never use this as encryption software. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function calculate(o={}){return H.result(()=>{
    const p=o.primeP===undefined?61:o.primeP,q=o.primeQ===undefined?53:o.primeQ,e=o.e===undefined?17:o.e,m=o.message===undefined?65:o.message;
    H.require([p,q].every(n=>H.prime(n)&&n>2&&n<=997)&&p!==q,'Use distinct odd primes up to 997.');
    const n=p*q,phi=(p-1)*(q-1);
    H.require(Number.isInteger(e)&&e>1&&e<phi&&H.gcd(e,phi)===1,'Use 1 < e < phi, coprime to phi.');
    H.require(Number.isInteger(m)&&m>=0&&m<n,'Message must be an integer from 0 to n-1.');
    const d=H.inverse(e,phi),c=H.modPow(m,e,n),decrypted=H.modPow(c,d,n);
    return {p,q,n,phi,e,d,m,c,decrypted};
  });}
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;const m=calculate(o),t=K.num(o.t),dec=o.mode==='decrypt';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'RSA with small numbers','Textbook arithmetic only; insecure without real encoding / padding')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'p = '+m.p+'; q = '+m.q,60,194)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'n = p x q = '+m.n,60,249)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'phi = (p-1)(q-1) = '+m.phi,60,304)));
    window.EXPLAIN.parts.fragment(ctx, "public-key", 'card', null, () => (H.tile(ctx,'Public: e = '+m.e,760,157,440,65,window.EXPLAIN.parts.progress(H.build(o,0,2)),C.blue,!dec,t,36)));
    window.EXPLAIN.parts.fragment(ctx, "private-key", 'card', null, () => (H.tile(ctx,'Private: d = '+m.d,760,245,440,65,window.EXPLAIN.parts.progress(H.build(o,1,2)),C.tealDk,dec,t,36)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'e x d mod phi = '+(m.e*m.d%m.phi),760,367,{color:C.textDim})));
    const box=[dec?'c = '+m.c:'m = '+m.m,dec?'power d':'power e',dec?'m = '+m.decrypted:'c = '+m.c],xs=[60,485,910];
    box.forEach((s,i)=>window.EXPLAIN.parts.part(ctx, ['input','operation','output'][i], 'card', () => (window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => (H.tile(ctx,s,xs[i],423,300,92,window.EXPLAIN.parts.progress(H.build(o,i,3)),i===1?C.tealDk:C.blue,window.EXPLAIN.parts.hot(null, H.index(o.highlight,3,Math.floor(t*0.6)%3)===i),t,40))))));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[380,470],[465,470]],o,0,2)));window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[805,470],[890,470]],o,1,2)));
    const equation=dec?m.c+'^'+m.d+' mod '+m.n+' = '+m.decrypted:m.m+'^'+m.e+' mod '+m.n+' = '+m.c;
    window.EXPLAIN.parts.link(ctx, 'equation', 'label', 'operation', () => (H.callout(ctx,o,{x:635,y:520,lx:60,ly:594,text:equation})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Public key: (n, e). Private exponent: d. Both use modulus n.',60,680)));
    H.end(ctx);
  }
  K.register('rsa',{draw,calculate});
})();
