/* EXPLAIN.hiringStructured.draw(ctx,V,{p,t,alpha,labels,highlight})
   Same questions, order, agreed answers and scale compared with a loose interview.
   Source: hiring fact ledger F001-F015 [OPM08], [OPMQ], [L14], [S22]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1,2].flatMap(i=>{const x=145+i*170,start=1.5+i*4;return [
      {key:'answer'+i,owner:'questions',target:'questions',start,arrive:start+1.4,end:start+2,path:[[337,315],[337,323],[x,323],[x,350]],box:[x-60,333,120,60]},
      {key:'score'+i,owner:'scale',target:'scale',start:start+2,arrive:start+3.2,end:start+3.8,path:[[x,393],[x,435]],box:[85,424,500,60]}
    ];}));

    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Structured and unstructured interviews',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'structured','card',hot=>{K.box(ctx,{x:55,y:100,w:565,h:435,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Structured',x:80,y:145,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'unstructured','card',hot=>{K.box(ctx,{x:650,y:100,w:575,h:435,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Unstructured',x:675,y:145,color:hot||C.blueLt,size:40,align:'left',weight:500,enter:'direct'});
      ['A: different questions','B: different questions','C: different questions'].forEach((s,i)=>K.text(ctx,{text:s,x:675,y:205+i*55,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
      K.text(ctx,{text:'Rating scale not required',x:675,y:410,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Acceptable answers',x:675,y:465,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'need not be agreed',x:675,y:508,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'questions','card',hot=>{
      K.box(ctx,{x:80,y:165,w:515,h:150,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      ['Tell me about a time a','project fell behind.','What did you do?'].forEach((s,i)=>K.text(ctx,{text:s,x:95,y:205+i*43,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
      (()=>['A','B','C'].forEach((s,i)=>{const x=145+i*170;K.box(ctx,{x:x-60,y:333,w:120,h:60,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:s,x:x-43,y:374,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[x,350],[x+40*H.effect(o,'answer'+i),350]],stroke:hot||C.textDim,width:3,isolate:false});K.path(ctx,{points:[[x,373],[x+40*H.effect(o,'answer'+i),373]],stroke:hot||C.textDim,width:3,isolate:false});K.path(ctx,{points:[[x,400],[x,430]],stroke:hot||C.blueLt,width:3,isolate:false});}))();
      if(o.labels)K.text(ctx,{text:'Same questions, same order',x:85,y:565,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'scale','scale',hot=>{const u=[0,1,2].reduce((n,i)=>n+H.effect(o,'score'+i),0)/3;if(u<1)K.path(ctx,{points:[[100,435],[570,435]],stroke:hot||C.blue,width:5,isolate:false});K.path(ctx,{points:[[100,435],[100+470*u,435]],stroke:hot||C.tealLt,width:5,isolate:false});K.text(ctx,{text:'One shared rating scale',x:100,y:473,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'agreed-answers','label',hot=>K.text(ctx,{text:'Agreed acceptable answers',x:85,y:515,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
    H.part(ctx,o,'job-analysis','card',hot=>{K.box(ctx,{x:80,y:585,w:515,h:95,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Job analysis',x:95,y:623,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Tasks and competencies',x:95,y:666,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'evidence','label',hot=>{K.text(ctx,{text:'Structured .42',x:675,y:565,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Unstructured .19',x:675,y:608,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});if(o.labels&&o.u>=.94){K.text(ctx,{text:'2022: average validity',x:675,y:651,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Across studies; not accuracy',x:675,y:694,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});}});

  });}
  K.register('hiringStructured',{draw});
})();
