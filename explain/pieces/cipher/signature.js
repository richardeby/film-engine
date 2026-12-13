/* EXPLAIN.signature.draw(ctx,V,{p,t,labels,alpha,highlight,message,received})
   message='PAY 10'; received defaults to message. Different received text depicts
   the tamper case with the original signature held fixed. 1..16 characters.
   This is a conceptual sign/verify pipeline, NOT a signature implementation.
   Assumptions: legitimate key pair, original signature valid, authentic public key;
   the illustrated alteration fails verification. highlight 0=sign, 1=verify.
   t runs data-flow sparks and key emphasis. The message itself remains visible. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  function example(o={}){return H.result(()=>{
    const message=String(o.message===undefined?'PAY 10':o.message),received=String(o.received===undefined?message:o.received);
    H.require(message.length>0&&received.length>0&&message.length<=16&&received.length<=16,'Use message labels of 1 to 16 characters.');
    return {message,received,tampered:message!==received};
  });}
  function key(ctx,x,y,color,o,lit){
    const p=window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p)));ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.strokeStyle=color;ctx.lineWidth=8;
    ctx.beginPath();ctx.arc(x,y,17,0,F.TAU);ctx.moveTo(x+17,y);ctx.lineTo(x+75,y);ctx.lineTo(x+75,y+18);ctx.moveTo(x+55,y);ctx.lineTo(x+55,y+12);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();
    if(lit)window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x,y,45,C.amber,(0.17+0.03*Math.sin(K.num(o.t)*3))*p)));
  }
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;const m=example(o),t=K.num(o.t),step=H.index(o.highlight,2,Math.floor(t*0.5)%2);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Digital signatures','Sign with the private key; verify with the public key.')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    if(![m.message,m.received].every(s=>H.fits(ctx,s,324))){H.error(ctx,o,'Use shorter message labels for this view.');H.end(ctx);return;}
    window.EXPLAIN.parts.fragment(ctx, "private-key", 'region', null, () => (H.label(ctx,o,'Private key',100,201)));window.EXPLAIN.parts.fragment(ctx, "public-key", 'region', null, () => (H.label(ctx,o,'Public key',890,201)));
    window.EXPLAIN.parts.fragment(ctx, 'private-key', 'region', null, () => (key(ctx,150,245,C.tealLt,o,step===0)));window.EXPLAIN.parts.fragment(ctx, 'public-key', 'region', null, () => (key(ctx,960,245,C.blueLt,o,step===1)));
    window.EXPLAIN.parts.fragment(ctx, "message", 'card', null, () => (H.tile(ctx,m.message,60,320,350,74,window.EXPLAIN.parts.progress(H.build(o,0,4)),C.tealDk,false,t,36)));
    window.EXPLAIN.parts.fragment(ctx, "sign", 'card', null, () => (H.tile(ctx,'Sign',80,440,310,70,window.EXPLAIN.parts.progress(H.build(o,1,4)),C.tealDk,step===0,t,40)));
    window.EXPLAIN.parts.fragment(ctx, "signature", 'card', null, () => (H.tile(ctx,'signature',485,440,310,70,window.EXPLAIN.parts.progress(H.build(o,2,4)),C.blue,true,t,36)));
    window.EXPLAIN.parts.fragment(ctx, "received", 'card', null, () => (H.tile(ctx,m.received,870,320,350,74,window.EXPLAIN.parts.progress(H.build(o,2,4)),C.blue,m.tampered,t,36)));
    window.EXPLAIN.parts.fragment(ctx, "verify", 'card', null, () => (H.tile(ctx,'Verify',890,440,310,70,window.EXPLAIN.parts.progress(H.build(o,3,4)),C.tealDk,step===1,t,40)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[235,404],[235,426]],o)));window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[1045,404],[1045,426]],o)));
    // Keys enter the operations directly, not the message cards.
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[150,277],[45,290],[45,475],[73,475]],window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p))))),{color:C.amber,width:3,head:8,smooth:false})));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[995,277],[1235,290],[1235,475],[1208,475]],window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p))))),{color:C.amber,width:3,head:8,smooth:false})));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[410,475],[465,475]],o)));window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[815,475],[870,475]],o)));
    // Public message travels separately from the signature. No secrecy is implied.
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[430,357],[850,357]],o,0,1,m.tampered?C.coral:C.amber)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "message-caption") ? H.label(ctx,o,m.tampered?'altered':'unchanged',640,304,{align:'center',color:m.tampered?C.coral:C.textDim}) : undefined)));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'signature', () => ((H.annotationEnabled(o, "signature-caption") ? H.label(ctx,o,'Signature unchanged',485,563,{size:36,color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.link(ctx, 'status', 'label', 'verify', () => (H.callout(ctx,o,{x:1045,y:516,lx:1210,ly:602,side:'left',text:m.tampered?'Verification fails':'Verification passes',color:m.tampered?C.coral:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Schematic: valid key pair and authentic public key assumed.',60,686)));
    H.end(ctx);
  }
  K.register('signature',{draw,example});
})();
