/* EXPLAIN.hiringStar.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four answer boxes reveal in order; the job rating scale still determines the rating.
   Source: hiring fact ledger F029-F039 [VAC], [OPMQ], [OPM08]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'situation',owner:'sequence',target:'situation',start:1.5,arrive:3,end:3.9,path:[[330,210],[330,240]],box:[65,240,530,180]},
      {key:'task',owner:'sequence',target:'task',start:3.9,arrive:5.9,end:6.8,path:[[595,332],[685,332]],box:[685,240,530,180]},
      {key:'action',owner:'sequence',target:'action',start:6.8,arrive:9,end:10,path:[[950,420],[950,433],[330,433],[330,445]],box:[65,445,530,180]},
      {key:'result',owner:'sequence',target:'result',start:10,arrive:12,end:13.5,path:[[595,532],[685,532]],box:[685,445,530,180]}
    ]);

    H.title(ctx,o,'STAR: situation, task, action, result');
    H.part(ctx,o,'question','card',hot=>{H.box(ctx,65,105,1150,105,hot||C.blueLt);H.text(ctx,'Tell me about a time you fixed a problem',90,150,hot||C.text);H.text(ctx,'that kept happening.',90,193,hot||C.text);});
    const rows=[['situation','Situation',65,240,['Our weekly report kept','going out late.']],['task','Task',685,240,['I was asked to get it','out on time.']],['action','Action',65,445,['I made a checklist and','moved two slow steps','earlier.']],['result','Result',685,445,['It went out on time for','the next eight weeks.']]];
    rows.forEach(([id,label,x,y,lines],i)=>H.part(ctx,o,id,'card',hot=>{H.box(ctx,x,y,530,180,hot||C.tealLt);H.text(ctx,label,x+20,y+42,hot||C.tealLt,40);lines.forEach((s,j)=>H.text(ctx,s,x+20,y+85+j*40,hot||C.text));H.meter(ctx,x+20,y+170,490,H.effect(o,id),hot||C.tealLt);},i));
    H.part(ctx,o,'sequence','edge',hot=>{const c=hot||C.amber;H.arrow(ctx,[[610,332],[670,332]],c);H.reveal(ctx,o,.56,()=>H.arrow(ctx,[[950,425],[950,433],[330,433],[330,440]],c));H.reveal(ctx,o,.70,()=>H.arrow(ctx,[[610,532],[670,532]],c));});
    H.part(ctx,o,'rating','label',hot=>{if(o.labels)H.text(ctx,"Still rated against the job's competencies and rating scale",65,670,hot||C.textDim);});

  });}
  H.register('hiringStar',{draw});
})();
