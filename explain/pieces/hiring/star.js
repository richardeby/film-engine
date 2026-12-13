/* EXPLAIN.hiringStar.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four answer boxes reveal in order; the job rating scale still determines the rating.
   Source: hiring fact ledger F029-F039 [VAC], [OPMQ], [OPM08]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'situation',owner:'sequence',target:'situation',start:1.5,arrive:3,end:3.9,path:[[330,210],[330,240]],box:[65,240,530,180]},
      {key:'task',owner:'sequence',target:'task',start:3.9,arrive:5.9,end:6.8,path:[[595,332],[685,332]],box:[685,240,530,180]},
      {key:'action',owner:'sequence',target:'action',start:6.8,arrive:9,end:10,path:[[950,420],[950,433],[330,433],[330,445]],box:[65,445,530,180]},
      {key:'result',owner:'sequence',target:'result',start:10,arrive:12,end:13.5,path:[[595,532],[685,532]],box:[685,445,530,180]}
    ]);

    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'STAR: situation, task, action, result',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'question','card',hot=>{K.box(ctx,{x:65,y:105,w:1150,h:105,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Tell me about a time you fixed a problem',x:90,y:150,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'that kept happening.',x:90,y:193,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    const rows=[['situation','Situation',65,240,['Our weekly report kept','going out late.']],['task','Task',685,240,['I was asked to get it','out on time.']],['action','Action',65,445,['I made a checklist and','moved two slow steps','earlier.']],['result','Result',685,445,['It went out on time for','the next eight weeks.']]];
    rows.forEach(([id,label,x,y,lines],i)=>H.part(ctx,o,id,'card',hot=>{K.box(ctx,{x:x,y:y,w:530,h:180,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:label,x:x+20,y:y+42,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});lines.forEach((s,j)=>K.text(ctx,{text:s,x:x+20,y:y+85+j*40,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));(()=>{K.path(ctx,{points:[[x+20,y+170],[x+20+490,y+170]],stroke:C.blue,width:3,isolate:false});if(H.effect(o,id)>0)K.path(ctx,{points:[[x+20,y+170],[x+20+490*H.effect(o,id),y+170]],stroke:hot||C.tealLt,width:5,isolate:false});})();},i));
    H.part(ctx,o,'sequence','edge',hot=>{const c=hot||C.amber;K.path(ctx,{points:[[610,332],[670,332]],stroke:c,width:4,arrow:true,head:12,headStyle:'open',isolate:false});(()=>K.path(ctx,{points:[[950,425],[950,433],[330,433],[330,440]],stroke:c,width:4,arrow:true,head:12,headStyle:'open',isolate:false}))();(()=>K.path(ctx,{points:[[610,532],[670,532]],stroke:c,width:4,arrow:true,head:12,headStyle:'open',isolate:false}))();});
    H.part(ctx,o,'rating','label',hot=>{if(o.labels)K.text(ctx,{text:"Still rated against the job's competencies and rating scale",x:65,y:670,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});});

  });}
  K.register('hiringStar',{draw});
})();
