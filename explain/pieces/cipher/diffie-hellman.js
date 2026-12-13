/* EXPLAIN.diffieHellman.draw(ctx,V,{p,t,labels,alpha,highlight,modulus,base,a,b})
   exchange({modulus=23,base=5,a=6,b=15}) -> public A,B and both shared values.
   Small prime modulus <=997; private exponents 1..p-2. The base need not be a
   primitive root, so arbitrary options are arithmetic examples only.
   highlight 0 public base, 1 exchange, 2 shared result; t cycles emphasis.
   Paint is explicitly an analogy. Neither paint nor these toy numbers are secure. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function exchange(o={}){return H.result(()=>{
    const p=o.modulus===undefined?23:o.modulus,g=o.base===undefined?5:o.base,a=o.a===undefined?6:o.a,b=o.b===undefined?15:o.b;
    H.require(H.prime(p)&&p>=5&&p<=997,'Use a prime modulus from 5 to 997.');
    H.require(Number.isInteger(g)&&g>=2&&g<p,'Base must be an integer from 2 to p-1.');
    H.require([a,b].every(n=>Number.isInteger(n)&&n>=1&&n<=p-2),'Private exponents must be from 1 to p-2.');
    const A=H.modPow(g,a,p),B=H.modPow(g,b,p);
    return {p,g,a,b,A,B,left:H.modPow(B,a,p),right:H.modPow(A,b,p)};
  });}
  function paint(ctx,x,y,col,p,t,lit,fill=1,under){ p=window.EXPLAIN.parts.progress(p);
    window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x-42,y-31,84,66,C.ink,p,lit?C.amber:C.blueLt)));
    window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => {
      if(fill>=1){H.rect(ctx,x-33,y-20,66,45,col,p);return;}
      if(under)H.rect(ctx,x-33,y-20,66,45,under,p);
      if(fill<=0)return;
      // A visible rising paint level replaces the almost imperceptible tint.
      ctx.save();ctx.beginPath();ctx.rect(x-33,y+25-45*fill,66,45*fill);ctx.clip();
      H.rect(ctx,x-33,y-20,66,45,col,p);ctx.restore();
    });
    if(lit)window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x,y,65,C.amber,0.15*p)));
  }
  // Amber remains the 28px signal; its paint-coloured centre identifies the
  // contribution. The same five faint echoes retain the approved 250ms trail.
  function paintCarrier(ctx,time,start,end,points,color){
    EX.motion.mover(ctx,time,{start:start,end:end,path:points});
    if(time<start||time>=end)return;
    const [x,y]=EX.motion.moverPoint(points,F.smooth(F.seg(time,start,end)));
    // not yet in EXPLAIN.motion: a second paint-coloured center identifies the contribution inside the amber token.
    // Transient like the mover itself, so it is drawn outside the advertised parts.
    EX.parts.unowned(ctx,()=>{ctx.save();ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,8,0,F.TAU);ctx.fill();ctx.restore();});
  }
  function draw(ctx,V,o={}){
    o=H.playback(o);
    if(!H.begin(ctx,V,o))return;const m=exchange(o),t=0,clock=o.clock,step=H.index(o.highlight,3,2);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Diffie-Hellman key exchange','Paint-mixing analogy beside exact toy arithmetic')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    window.EXPLAIN.parts.fragment(ctx, "public-paint", 'region', null, () => (H.label(ctx,o,'Public paint',315,185,{align:'center'})));
    window.EXPLAIN.parts.fragment(ctx, 'public-paint', 'region', null, () => (paint(ctx,315,235,C.amber,window.EXPLAIN.parts.progress(H.build(o,0,5)),t,false)));
    window.EXPLAIN.parts.fragment(ctx, "alice", 'group', null, () => (H.label(ctx,o,'Alice',160,301,{align:'center'})));window.EXPLAIN.parts.fragment(ctx, "bob", 'group', null, () => (H.label(ctx,o,'Bob',470,301,{align:'center'})));
    const publicMix=[F.mixHex(C.amber,C.teal,0.5),F.mixHex(C.amber,C.blue,0.5)],secret=F.mixHex(F.mixHex(C.amber,C.teal,0.5),C.blue,1/3);
    [160,470].forEach((x,i)=>{window.EXPLAIN.parts.fragment(ctx,i?'bob':'alice','group',null,()=>{
      window.EXPLAIN.parts.part(ctx, 'private-paint', 'region', () => (paint(ctx,x,345,i?C.blue:C.teal,window.EXPLAIN.parts.progress(H.build(o,1,5)),t,false)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[315+(i?45:-45),235],[x,275]],o,i,2)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[x,383],[x,408]],o,i,2)));
      window.EXPLAIN.parts.part(ctx, 'public-mix', 'region', () => (paint(ctx,x,450,publicMix[i],window.EXPLAIN.parts.progress(H.build(o,2,5)),t,false,H.easeAt(clock,i?5.8:3.1))));
      // Send the mixed public paint to the OTHER party. Each recipient then
      // adds their own private paint (outer path) to reach the equal mixture.
      const other=i?160:470,outer=i?550:80;
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.rail(ctx,[[x,487],[other,529]],C.amber)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.rail(ctx,[[x+(i?43:-43),345],[outer,345],[outer,566],[x+(i?48:-48),566]],i?C.blueLt:C.tealLt)));
      window.EXPLAIN.parts.part(ctx, 'shared-paint', 'region', () => {
        const received=i?8.4:10.2,added=i?11.9:14.1;
        // The received mixture is followed by a distinctly coloured private
        // layer. Only after that layer arrives does the equal mixture grow.
        if(clock<added)paint(ctx,x,566,publicMix[1-i],window.EXPLAIN.parts.progress(H.build(o,4,5)),t,false,H.easeAt(clock,received,.35));
        else if(clock<added+.25)paint(ctx,x,566,i?C.blue:C.teal,window.EXPLAIN.parts.progress(H.build(o,4,5)),t,false,H.easeAt(clock,added,.25),publicMix[1-i]);
        else paint(ctx,x,566,secret,window.EXPLAIN.parts.progress(H.build(o,4,5)),t,false,H.easeAt(clock,added+.25,.55),i?C.blue:C.teal);
      });});
    });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'private',315,356,{align:'center',color:C.textDim})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "exchange-caption") ? H.label(ctx,o,'exchange',315,415,{align:'center',size:36}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "mix-caption") ? H.label(ctx,o,'add own',315,550,{align:'center',color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "mix-private-caption") ? H.label(ctx,o,'private',315,596,{align:'center',color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'p = '+m.p+'; g = '+m.g,690,190)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Private: a = '+m.a+'; b = '+m.b,690,246)));
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'alice/public-mix', () => (H.label(ctx,o,'A = '+m.g+'^'+m.a+' mod '+m.p+' = '+m.A,690,324,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'bob/public-mix', () => (H.label(ctx,o,'B = '+m.g+'^'+m.b+' mod '+m.p+' = '+m.B,690,380,{color:C.amber})));
    const resultColor=at=>F.mixHex(C.text,C.amberCore,Math.sin(Math.PI*F.seg(clock,at,at+.65))**2);
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'alice/shared-paint', () => {
      H.label(ctx,o,'Alice: '+m.B+'^'+m.a+' mod '+m.p+' = '+m.left,690,480,{color:resultColor(14.35)});
      EX.motion.arrival(ctx,F.seg(clock,14.35,(14.35)+.3),[678,438,540,54]);
    });
    window.EXPLAIN.parts.link(ctx, 'arithmetic', 'label', 'bob/shared-paint', () => {
      H.label(ctx,o,'Bob: '+m.A+'^'+m.b+' mod '+m.p+' = '+m.right,690,536,{color:resultColor(12.15)});
      EX.motion.arrival(ctx,F.seg(clock,12.15,(12.15)+.3),[678,494,540,54]);
    });
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'bob/shared-paint', () => (H.callout(ctx,o,{x:470,y:566,lx:690,ly:610,text:'Shared value = '+m.left})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Toy numbers; unauthenticated DH allows active impersonation.',60,686)));
    // Public contributions form sequentially; each crosses to the other
    // party, whose own private contribution produces the matching mixture.
    paintCarrier(ctx,clock,1.3,3.1,[[315,235],[220,260],[160,345],[160,450]],C.amber);
    EX.motion.arrival(ctx,F.seg(clock,3.1,(3.1)+.3),[118,419,84,66]);
    paintCarrier(ctx,clock,4,5.8,[[315,235],[410,260],[470,345],[470,450]],C.amber);
    EX.motion.arrival(ctx,F.seg(clock,5.8,(5.8)+.3),[428,419,84,66]);
    paintCarrier(ctx,clock,7,8.4,[[160,450],[160,487],[470,529],[470,566]],publicMix[0]);
    EX.motion.arrival(ctx,F.seg(clock,8.4,(8.4)+.3),[428,535,84,66]);
    paintCarrier(ctx,clock,8.8,10.2,[[470,450],[470,487],[160,529],[160,566]],publicMix[1]);
    EX.motion.arrival(ctx,F.seg(clock,10.2,(10.2)+.3),[118,535,84,66]);
    paintCarrier(ctx,clock,10.6,11.9,[[513,345],[550,345],[550,566],[470,566]],C.blue);
    EX.motion.arrival(ctx,F.seg(clock,11.9,(11.9)+.3),[428,535,84,66]);
    paintCarrier(ctx,clock,12.8,14.1,[[117,345],[80,345],[80,566],[160,566]],C.teal);
    EX.motion.arrival(ctx,F.seg(clock,14.1,(14.1)+.3),[118,535,84,66]);
    H.end(ctx);
  }
  K.register('diffieHellman',{draw,exchange});
})();
