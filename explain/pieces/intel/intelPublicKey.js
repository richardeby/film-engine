/* EXPLAIN.intelPublicKey.draw(ctx,V,{p,t,labels,highlight,phase,sender,recipient,title})
   phase 0..1: encrypt -> transport -> decrypt; default clamps t/6.
   highlight: 'public'|'ciphertext'|'private'. sender/recipient: short names.
   Padlock metaphor only; does not model algorithms, signatures or authentication. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelPublicKey',(ctx,o)=>{
    const phase=F.clamp(H.num(o.phase,o.t/6));
    H.heading(ctx,o,'Public-key encryption','Padlock metaphor: public lock, private unlocking key');
    window.EXPLAIN.parts.part(ctx,String('public'),'region',()=> (H.item(ctx,240,390,window.EXPLAIN.parts.progress(H.part(o,0,3)),()=>{
      H.box(ctx,-190,-116,380,270,C.ink,H.on(o,'public')?C.coral:C.tealDk);
      H.icon(ctx,'document',-83,0,105,C.tealLt);H.icon(ctx,'lock',67,0,104,C.blueLt);
      H.text(ctx,o.sender||'Sender',0,124,1,{align:'center'});
    })));
    window.EXPLAIN.parts.part(ctx,String('private'),'region',()=> (H.item(ctx,1020,390,window.EXPLAIN.parts.progress(H.part(o,2,3)),()=>{
      H.box(ctx,-210,-116,420,270,C.ink,H.on(o,'private')?C.coral:C.tealDk);
      H.icon(ctx,'key',-95,0,105,C.coral);H.icon(ctx,phase>=1?'document':'lock',70,0,105,C.tealLt);
      H.text(ctx,o.recipient||'Recipient',0,124,1,{align:'center'});
    })));
    H.flow(ctx,[[830,222],[600,222],[380,222]],window.EXPLAIN.parts.progress(H.part(o,1,3)),o.t,true,C.blueLt);
    window.EXPLAIN.parts.fragment(ctx,String('public'),'region',null,()=> (H.call(ctx,o,'Public key: shareable',600,222,360,179,o.p,'right',C.blueLt)));
    H.flow(ctx,[[445,400],[790,400]],window.EXPLAIN.parts.progress(H.part(o,1,3)),o.t,true);
    window.EXPLAIN.parts.part(ctx,String('ciphertext'),'region',()=> (H.item(ctx,490+230*F.ease.inOut(phase),400,window.EXPLAIN.parts.progress(H.part(o,1,3)),()=>{
      H.box(ctx,-39,-43,78,86,C.navy,H.on(o,'ciphertext')?C.coral:C.amber);
      H.icon(ctx,'lock',0,0,60,C.amber);
    })));
    window.EXPLAIN.parts.fragment(ctx,String('ciphertext'),'region',null,()=> (H.nameCall(ctx,o,'Ciphertext',610,443,494,560,o.p,'right',C.amber)));
    if(o.labels)H.text(ctx,'Private key stays here',838,604,o.p,{color:C.coral});
    H.note(ctx,o,'Real keys are mathematical; identity checks are outside this metaphor.');
  });
})();
