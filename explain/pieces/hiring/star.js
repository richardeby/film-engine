/* EXPLAIN.hiringStar.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four answer boxes reveal in order; the job rating scale still determines the rating.
   Source: hiring fact ledger F029-F039 [VAC], [OPMQ], [OPM08]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{

    H.title(ctx,o,'STAR: situation, task, action, result');
    H.part(ctx,o,'question','card',hot=>{H.box(ctx,65,105,1150,105,hot||C.blueLt);H.text(ctx,'Tell me about a time you fixed a problem',90,150,hot||C.text);H.text(ctx,'that kept happening.',90,193,hot||C.text);});
    const n=Math.min(4,Math.floor(Math.max(0,o.t)/1.5)+1);
    const rows=[['situation','Situation',65,240,['Our weekly report kept','going out late.']],['task','Task',685,240,['I was asked to get it','out on time.']],['action','Action',65,445,['I made a checklist and','moved two slow steps','earlier.']],['result','Result',685,445,['It went out on time for','the next eight weeks.']]];
    rows.forEach(([id,label,x,y,lines],i)=>H.part(ctx,o,id,'card',hot=>{H.box(ctx,x,y,530,180,hot||(i<n?C.tealLt:C.blue));H.text(ctx,label,x+20,y+42,hot||C.tealLt,40);if(i<n)lines.forEach((s,j)=>H.text(ctx,s,x+20,y+85+j*40,hot||C.text));},i));
    H.part(ctx,o,'sequence','edge',hot=>{const c=hot||C.amber;H.arrow(ctx,[[610,332],[670,332]],c);H.arrow(ctx,[[950,425],[950,433],[330,433],[330,440]],c);H.arrow(ctx,[[610,532],[670,532]],c);});
    H.part(ctx,o,'rating','label',hot=>{if(o.labels)H.text(ctx,"Still rated against the job's competencies and rating scale",65,670,hot||C.textDim);});

  });}
  H.register('hiringStar',{draw});
})();
