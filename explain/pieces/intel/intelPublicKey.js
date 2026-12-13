/* EXPLAIN.intelPublicKey.draw(ctx,V,{p,t,labels,highlight,phase,sender,recipient,title})
   phase 0..1: encrypt -> transport -> decrypt; default clamps t/6.
   highlight: 'public'|'ciphertext'|'private'. sender/recipient: short names.
   Padlock metaphor only; does not model algorithms, signatures or authentication. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelPublicKey',(ctx,o)=>{
    const time=Number.isFinite(o.phase)?F.clamp(o.phase)*16:o.clock;
    const sealed=F.smooth(F.seg(time,5.5,6.3)),opened=F.smooth(F.seg(time,13.3,14.2));
    H.heading(ctx,o,'Public-key encryption','Padlock metaphor: public lock, private unlocking key');
    window.EXPLAIN.parts.part(ctx,String('public'),'region',()=> (H.item(ctx,240,390,window.EXPLAIN.parts.progress(H.part(o,0,3)),()=>{
      H.box(ctx,-190,-116,380,270,C.ink,H.on(o,'public')?C.coral:C.tealDk);
      H.icon(ctx,'document',-83,0,105,C.tealLt);
      // Only the shackle closes, after the public key has arrived.
      ctx.save();ctx.translate(67,0);ctx.scale(1.04,1.04);
      H.box(ctx,-30,-3,60,48,C.tealDk,C.blueLt);
      ctx.strokeStyle=C.blueLt;ctx.lineWidth=5;ctx.beginPath();
      ctx.arc(17*(1-sealed),-5,22,Math.PI,F.TAU);ctx.stroke();
      H.line(ctx,[[-22,-5],[-22,-5+11*sealed]],C.blueLt,5);
      H.line(ctx,[[22,-5],[22,6]],C.blueLt,5);
      H.circle(ctx,0,16,5,C.amber);H.line(ctx,[[0,20],[0,29]],C.blueLt,4);ctx.restore();
      EX.motion.arrival(ctx,F.seg(time,5.5,(5.5)+.3),[23,-54,90,109]);
      H.text(ctx,o.sender||'Sender',0,124,1,{align:'center'});
    })));
    window.EXPLAIN.parts.part(ctx,String('private'),'region',()=> (H.item(ctx,1020,390,window.EXPLAIN.parts.progress(H.part(o,2,3)),()=>{
      H.box(ctx,-210,-116,420,270,C.ink,H.on(o,'private')?C.coral:C.tealDk);
      H.icon(ctx,'key',-95,0,105,C.coral);
      H.icon(ctx,'document',70,0,105,H.ink(C.textDim,C.tealLt,opened));
      if(opened>0&&opened<1)for(let i=0;i<4;i++){
        const x=70-21,y=(-24+i*16)*1.05,w=(i===3?24:40)*1.05;
        H.line(ctx,[[x,y],[x+w*opened,y]],C.tealLt,3.15);
      }
      EX.motion.arrival(ctx,F.seg(time,13.3,(13.3)+.3),[24,-55,92,110]);
      H.text(ctx,o.recipient||'Recipient',0,124,1,{align:'center'});
    })));
    H.line(ctx,[[830,222],[600,222],[380,222]],C.blueLt,2);
    window.EXPLAIN.parts.fragment(ctx,String('public'),'region',null,()=> (H.call(ctx,o,'Public key: shareable',600,222,360,179,o.p,'right',C.blueLt)));
    H.line(ctx,[[445,400],[790,400]],C.blueLt,2);
    window.EXPLAIN.parts.part(ctx,String('ciphertext'),'region',()=> (H.item(ctx,720,400,window.EXPLAIN.parts.progress(H.part(o,1,3)),()=>{
      H.box(ctx,-39,-43,78,86,C.navy,H.on(o,'ciphertext')?C.coral:C.amber);
      H.icon(ctx,'lock',0,0,60,C.amber);
    })));
    window.EXPLAIN.parts.fragment(ctx,String('ciphertext'),'region',null,()=> (H.nameCall(ctx,o,'Ciphertext',610,443,494,560,o.p,'right',C.amber)));
    if(o.labels)H.text(ctx,'Private key stays here',838,604,o.p,{color:C.coral});
    H.note(ctx,o,'Real keys are mathematical; identity checks are outside this metaphor.');
    window.EXPLAIN.parts.fragment(ctx,'public','region',null,()=>
      EX.motion.mover(ctx,time,{start:1.4,end:5.5,path:[[830,222],[380,222],[307,222],[307,350]]}));
    window.EXPLAIN.parts.fragment(ctx,'ciphertext','region',null,()=>{
      EX.motion.mover(ctx,time,{start:6.6,end:10.4,path:[[307,400],[720,400]],label:'Ciphertext'});
      EX.motion.arrival(ctx,F.seg(time,10.4,(10.4)+.3),[677,353,86,94]);
      EX.motion.mover(ctx,time,{start:10.8,end:12,path:[[720,400],[925,400]]});
      EX.motion.arrival(ctx,F.seg(time,12,(12)+.3),[870,340,110,110]);
      EX.motion.mover(ctx,time,{start:12.3,end:13.3,path:[[925,400],[1090,400]]});
    });
  });
})();
