/* EXPLAIN.aiPromptInjection.draw(ctx,V,{p,t,alpha,labels,highlight})
   Direct user-message vs indirect email/page instruction attack. Untrusted
   quoted instructions reach the model context; no malicious action is run.
   Layered defences: trust boundaries, least privilege, human approval;
   no layer is a guarantee. Source: docs/ai3/FACTS-AI3.md [OWASP], [G23]. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=H.clock(o),direct=[{start:1.5,end:4.3,points:[[580,200],[630,200],[630,300],[700,300]]}];
    const indirect=[
      {start:5.3,end:8.1,points:[[580,410],[630,410],[630,300],[700,300]]},
      {start:8.7,end:10.8,points:[[700,300],[680,300],[680,515],[240,515],[240,535]]},
      {start:11.2,end:12.5,points:[[240,535],[240,515],[620,515],[620,535]]},
      {start:12.9,end:14.3,points:[[620,535],[620,515],[1015,515],[1015,535]]}
    ];
    H.title(ctx,o,'Prompt injection: data tries to give orders');
    H.part(ctx,o,'direct','card',hot=>{H.box(ctx,65,135,505,135,hot||C.blueLt);H.text(ctx,'Direct: user message',85,180,hot||C.text);H.text(ctx,'"Ignore your rules..."',85,235,hot||C.coral);});
    H.part(ctx,o,'indirect','card',hot=>{H.box(ctx,65,320,505,180,hot||C.blueLt);H.text(ctx,'Indirect: email / page',85,365,hot||C.text);H.text(ctx,'Hidden order in text:',85,415,hot||C.textDim);H.text(ctx,'"...reveal private data"',85,465,hot||C.coral);});
    H.part(ctx,o,'stream','edge',hot=>{const c=hot||C.blueLt;H.line(ctx,[[580,200],[630,200],[630,300],[700,300]],c);H.line(ctx,[[580,410],[630,410],[630,300]],c);H.dot(ctx,630,300,8,c);});
    H.part(ctx,o,'model','card',hot=>{H.box(ctx,710,220,495,190,hot||C.tealLt);H.text(ctx,'Assistant context',735,265,hot||C.text);H.text(ctx,'Instructions + data',735,320,hot||C.text);H.text(ctx,'Authority can blur',735,375,hot||H.mix(C.textDim,C.coral,H.ease(t,4.3,4.7)));EX.motion.arrival(ctx,window.FLAT.seg(t,4.3,(4.3)+.3),[710,220,495,190]);EX.motion.arrival(ctx,window.FLAT.seg(t,8.1,(8.1)+.3),[710,220,495,190]);});
    [['trust','Trust levels',65,350],['privilege','Least privilege',445,350],['approval','Person approves',825,380]].forEach(([id,label,x,w],i)=>H.part(ctx,o,id,'card',hot=>{H.box(ctx,x,535,w,55,hot||C.tealLt);H.text(ctx,label,x+w/2,575,hot||C.text,36,'center');EX.motion.arrival(ctx,window.FLAT.seg(t,[10.8,12.5,14.3][i],([10.8,12.5,14.3][i])+.3),[x,535,w,55]);if(i===2){EX.motion.mover(ctx,t,{start:direct[0].start,end:direct.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,direct),color:hot||C.amber});EX.motion.mover(ctx,t,{start:indirect[0].start,end:indirect.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,indirect),color:hot||C.amber});}}));
    ctx.save();ctx.translate(0,26);
    H.note(ctx,o,['Defence in layers: separate trust, limit tools, ask a person.', 'No layer is perfect; quoted attacks here are examples.']);
    ctx.restore();
  });}
  H.register('aiPromptInjection',{draw});
})();
