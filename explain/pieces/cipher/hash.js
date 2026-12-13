/* EXPLAIN.hash.draw(ctx,V,{p,t,labels,alpha,highlight,a,b,mode})
   compare({a='cat',b='bat'}) -> actual UTF-8 SHA-256 digests and changed-bit count.
   mode='avalanche' (default) or 'oneWay'. highlight 0..63 selects a hex digit.
   Full digests, four rows of 16 hex digits; changed digits have coral marks.
   draw accepts input labels <=20 characters. t moves a scan highlight.
   An example of diffusion, not a claim that every output bit must change. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function compare(o={}){return H.result(()=>{
    const a=String(o.a===undefined?'cat':o.a),b=String(o.b===undefined?'bat':o.b);
    H.require(a.length<=4096&&b.length<=4096,'Use messages up to 4096 characters.');
    const ha=H.sha256(a),hb=H.sha256(b);return {a,b,ha,hb,changed:H.bitDistance(ha,hb)};
  });}
  function oneWay(ctx,o){
    const t=K.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Hash functions: one-way','SHA-256 maps messages to 256-bit digests.')));
    window.EXPLAIN.parts.fragment(ctx, "message", 'card', null, () => (H.tile(ctx,'message',75,230,280,95,window.EXPLAIN.parts.progress(H.build(o,0,3)),C.tealDk,false,t,40)));
    window.EXPLAIN.parts.fragment(ctx, "hash", 'card', null, () => (H.tile(ctx,'SHA-256',495,230,290,95,window.EXPLAIN.parts.progress(H.build(o,1,3)),C.blue,true,t,40)));
    window.EXPLAIN.parts.fragment(ctx, "digest", 'card', null, () => (H.tile(ctx,'256 bits',925,230,280,95,window.EXPLAIN.parts.progress(H.build(o,2,3)),C.tealDk,false,t,40)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[375,278],[475,278]],o,0,2)));window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[805,278],[905,278]],o,1,2)));
    window.EXPLAIN.parts.fragment(ctx,'inverse','edge',null,()=>{window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[1065,360],[640,420],[215,360]],window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p))))),{color:C.coral,width:3,dash:[10,8]})));
    const p=window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p)));ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.strokeStyle=C.coral;ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(620,397);ctx.lineTo(660,437);ctx.moveTo(620,437);ctx.lineTo(660,397);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();});
    window.EXPLAIN.parts.fragment(ctx, "inverse", 'edge', null, () => (H.callout(ctx,o,{x:640,y:420,lx:60,ly:496,text:'No efficient general inverse known'})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Many possible inputs; a fixed-size output.',60,589)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Short guesses can still be hashed and checked.',60,673)));
  }
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;
    if(o.mode==='oneWay'){oneWay(ctx,o);H.end(ctx);return;}
    const m=compare(o),t=K.num(o.t),active=H.index(o.highlight,64,Math.floor(t*4)%64);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Hash avalanche','SHA-256: UTF-8 input, all 256 output bits shown in hex')));
    if(m.error||m.a.length>20||m.b.length>20){H.error(ctx,o,m.error||'View: use input labels <= 20 characters.');H.end(ctx);return;}
    if(![m.a,m.b].every(s=>H.fits(ctx,s,470,40))){H.error(ctx,o,'Use shorter input labels for this view.');H.end(ctx);return;}
    for(let k=0;k<2;k++){ const _partC2556 = window.EXPLAIN.parts.begin(ctx, k?'message-b':'message-a', 'card', undefined); try {
      const x=k?710:70,hash=k?m.hb:m.ha;
      window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => (H.tile(ctx,k?m.b:m.a,x,162,500,70,window.EXPLAIN.parts.progress(H.build(o,k,2)),k?C.blue:C.tealDk,true,t,40)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[x+250,246],[x+250,312]],o,k,2)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'SHA-256',x+290,288,{size:36,color:C.textDim})));
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x,333,500,230,C.ink,window.EXPLAIN.parts.progress(H.build(o,k,2)))));
      for(let i=0;i<64;i++){ const _partC2885 = window.EXPLAIN.parts.begin(ctx, 'digit-'+(i+1), 'cell', undefined); try {
        const xx=x+32+(i%16)*29,yy=375+Math.floor(i/16)*52,b=window.EXPLAIN.parts.progress(H.build(o,i,64));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,hash[i],xx,yy,window.EXPLAIN.parts.progress(b),{size:36,align:'center',color:i===active?C.amber:C.text})));
        if(m.ha[i]!==m.hb[i])window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,xx-9,yy+8,18,4,C.coral,b)));
      } finally { window.EXPLAIN.parts.end(_partC2885); } }
    } finally { window.EXPLAIN.parts.end(_partC2556); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,o,{x:320,y:565,lx:60,ly:620,text:m.changed+' of 256 bits differ in this pair.'})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Coral marks changed hex digits; not every bit changes.',60,680)));
    H.end(ctx);
  }
  K.register('hash',{draw,compare,sha256:H.sha256});
})();
