/* EXPLAIN.diffieHellman.draw(ctx,V,{p,t,labels,alpha,highlight,modulus,base,a,b})
   exchange({modulus=23,base=5,a=6,b=15}) -> public A,B and both shared values.
   Small prime modulus <=997; private exponents 1..p-2. The base need not be a
   primitive root, so arbitrary options are arithmetic examples only.
   highlight 0 public base, 1 exchange, 2 shared result; t cycles emphasis.
   Paint is explicitly an analogy. Neither paint nor these toy numbers are secure. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit;
  function exchange(o={}){return H.result(()=>{
    const p=o.modulus===undefined?23:o.modulus,g=o.base===undefined?5:o.base,a=o.a===undefined?6:o.a,b=o.b===undefined?15:o.b;
    H.require(H.prime(p)&&p>=5&&p<=997,'Use a prime modulus from 5 to 997.');
    H.require(Number.isInteger(g)&&g>=2&&g<p,'Base must be an integer from 2 to p-1.');
    H.require([a,b].every(n=>Number.isInteger(n)&&n>=1&&n<=p-2),'Private exponents must be from 1 to p-2.');
    const A=H.modPow(g,a,p),B=H.modPow(g,b,p);
    return {p,g,a,b,A,B,left:H.modPow(B,a,p),right:H.modPow(A,b,p)};
  });}
  function paint(ctx,x,y,col,p,t,lit){ p=window.EXPLAIN.parts.progress(p);
    window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x-42,y-31,84,66,C.ink,p,lit?C.amber:C.blueLt)));
    window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x-33,y-20+Math.sin(t*1.4+x)*2,66,45,col,p)));
    if(lit)window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x,y,65,C.amber,0.15*p)));
  }
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;const m=exchange(o),t=H.num(o.t),step=H.index(o.highlight,3,Math.floor(t*0.4)%3);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Diffie-Hellman key exchange','Paint-mixing analogy beside exact toy arithmetic')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    window.EXPLAIN.parts.fragment(ctx, "public-paint", 'region', null, () => (H.label(ctx,o,'Public paint',315,185,{align:'center'})));
    window.EXPLAIN.parts.fragment(ctx, 'public-paint', 'region', null, () => (paint(ctx,315,235,C.amber,window.EXPLAIN.parts.progress(H.build(o,0,5)),t,step===0)));
    window.EXPLAIN.parts.fragment(ctx, "alice", 'group', null, () => (H.label(ctx,o,'Alice',160,301,{align:'center'})));window.EXPLAIN.parts.fragment(ctx, "bob", 'group', null, () => (H.label(ctx,o,'Bob',470,301,{align:'center'})));
    const publicMix=[F.mixHex(C.amber,C.teal,0.5),F.mixHex(C.amber,C.blue,0.5)],secret=F.mixHex(F.mixHex(C.amber,C.teal,0.5),C.blue,1/3);
    [160,470].forEach((x,i)=>{window.EXPLAIN.parts.fragment(ctx,i?'bob':'alice','group',null,()=>{
      window.EXPLAIN.parts.part(ctx, 'private-paint', 'region', () => (paint(ctx,x,345,i?C.blue:C.teal,window.EXPLAIN.parts.progress(H.build(o,1,5)),t,false)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[315+(i?45:-45),235],[x,275]],o,i,2)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[x,383],[x,408]],o,i,2)));
      window.EXPLAIN.parts.part(ctx, 'public-mix', 'region', () => (paint(ctx,x,450,publicMix[i],window.EXPLAIN.parts.progress(H.build(o,2,5)),t,step===1)));
      // Send the mixed public paint to the OTHER party. Each recipient then
      // adds their own private paint (outer path) to reach the equal mixture.
      const other=i?160:470,outer=i?550:80;
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[x,487],[other,529]],window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(H.build(o,3,5)))),{color:C.amber,width:3,head:8})));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[x+(i?43:-43),345],[outer,345],[outer,566],[x+(i?48:-48),566]],window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(H.build(o,4,5)))),{color:i?C.blueLt:C.tealLt,width:3,head:8,smooth:false})));
      window.EXPLAIN.parts.part(ctx, 'shared-paint', 'region', () => (paint(ctx,x,566,secret,window.EXPLAIN.parts.progress(H.build(o,4,5)),t,step===2)));});
    });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'private',315,356,{align:'center',color:C.textDim})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "exchange-caption") ? H.label(ctx,o,'exchange',315,415,{align:'center',size:36}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "mix-caption") ? H.label(ctx,o,'add own',315,550,{align:'center',color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "mix-private-caption") ? H.label(ctx,o,'private',315,596,{align:'center',color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'p = '+m.p+'; g = '+m.g,690,190)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Private: a = '+m.a+'; b = '+m.b,690,246)));
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'alice/public-mix', () => (H.label(ctx,o,'A = '+m.g+'^'+m.a+' mod '+m.p+' = '+m.A,690,324,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'bob/public-mix', () => (H.label(ctx,o,'B = '+m.g+'^'+m.b+' mod '+m.p+' = '+m.B,690,380,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'alice/shared-paint', () => (H.label(ctx,o,'Alice: '+m.B+'^'+m.a+' mod '+m.p+' = '+m.left,690,480)));
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'bob/shared-paint', () => (H.label(ctx,o,'Bob: '+m.A+'^'+m.b+' mod '+m.p+' = '+m.right,690,536)));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'bob/shared-paint', () => (H.callout(ctx,o,{x:470,y:566,lx:690,ly:610,text:'Shared value = '+m.left})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Toy numbers; unauthenticated DH allows active impersonation.',60,686)));
    H.end(ctx);
  }
  H.register('diffieHellman',{draw,exchange});
})();
