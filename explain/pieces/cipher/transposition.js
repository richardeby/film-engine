/* EXPLAIN.transposition.draw(ctx,V,{p,t,labels,alpha,highlight,text,order,move})
   make({text='SECRET',order=[2,0,4,1,5,3]}) -> cipher, order.
   order[j] is the zero-based input index read at output position j.
   move 0..1 slides a travelling copy along its permutation path (default from t).
   Input and output rows remain as reference. Labels display one-based indices. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, C=F.C, H=EX.cipherKit,K=EX.kit;
  function make(o={}) { return H.result(()=>{
    const text=H.letters(o.text===undefined?'SECRET':o.text), n=text.length;
    const order=o.order===undefined?(n===6?[2,0,4,1,5,3]:Array.from({length:n},(_,i)=>n-1-i)):o.order;
    H.require(n>0 && n<=12,'Use 1 to 12 letters.');
    H.require(Array.isArray(order)&&order.length===n&&new Set(order).size===n&&order.every(i=>Number.isInteger(i)&&i>=0&&i<n),
      'Order must contain every input index once.');
    return {text,order:order.slice(),cipher:order.map(i=>text[i]).join('')};
  }); }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return; const m=make(o),t=K.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Transposition','The letters stay; their positions change.')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    const n=m.text.length,w=Math.min(125,1080/n),x=(1280-n*w)/2,active=H.index(o.highlight,n,Math.floor(t*0.55)%n);
    window.EXPLAIN.parts.fragment(ctx,'input','group',null,()=>{});window.EXPLAIN.parts.fragment(ctx,'output','group',null,()=>{});for(let j=0;j<n;j++) {
      const xx=x+j*w, b=window.EXPLAIN.parts.progress(H.build(o,j,n));
      window.EXPLAIN.parts.link(ctx, 'position', 'label', 'input', () => (H.label(ctx,o,String(j+1),xx+(w-12)/2,198,{align:'center',color:C.textDim})));
      window.EXPLAIN.parts.link(ctx, 'letter-'+(j+1), 'card', 'input', () => (H.tile(ctx,m.text[j],xx,220,w-12,70,b,C.tealDk,j===m.order[active],t)));
      window.EXPLAIN.parts.link(ctx, 'letter-'+(m.order[j]+1), 'card', 'output', () => (H.tile(ctx,m.cipher[j],xx,458,w-12,70,b,C.blue,j===active,t)));
      const src=x+m.order[j]*w+(w-12)/2, dst=xx+(w-12)/2;
      window.EXPLAIN.parts.part(ctx, 'route-'+(m.order[j]+1)+'-to-'+(j+1), 'edge', () => (F.arrow(ctx,[[src,300],[dst,446]],window.EXPLAIN.parts.progress(F.ease.out(b)),{color:j===active?C.amber:C.dusk,width:j===active?4:2,head:8,alpha:j===active?1:0.55})));
    }
    const u=F.ease.inOut(K.unit(o.move,F.mod(t/4,1))), src=x+m.order[active]*w, dst=x+active*w;
    window.EXPLAIN.parts.fragment(ctx, "travelling-letter", 'card', null, () => (H.tile(ctx,m.text[m.order[active]],F.lerp(src,dst,u),F.lerp(220,458,u),w-12,70,window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p))),C.teal,true,t)));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'output/letter-'+(m.order[active]+1), () => (H.callout(ctx,o,{x:dst+(w-12)/2,y:538,lx:60,ly:606,text:'Input '+(m.order[active]+1)+' becomes output '+(active+1)})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'A fixed permutation; no letters added or removed.',60,680)));
    H.end(ctx);
  }
  K.register('transposition',{draw,make});
})();
