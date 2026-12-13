/* EXPLAIN.hiringSimilarToMe.draw(ctx,V,{p,t,alpha,labels,highlight})
   Equal level-three answers; a shared hobby raises B to four, then anchor checking restores three.
   Source: hiring fact ledger F052-F062 [OPM08], [R12], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'hobby',owner:'shared-hobby',target:'candidate-b',start:1.5,arrive:4,end:5.4,path:[[1040,205],[1160,220],[1160,375],[1040,375]],box:[665,245,550,220]},
      {key:'drift',owner:'drift',target:'candidate-b',start:5.4,arrive:7.2,end:8.4,path:[[1040,400],[1040,425],[910,425]],label:'4',box:[680,400,300,52]},
      {key:'anchor',owner:'anchor-check',target:'anchor',start:8.4,arrive:10.2,end:11,path:[[910,465],[640,485],[610,550]],box:[65,505,550,95]},
      {key:'check',owner:'anchor-check',target:'candidate-b',start:11,arrive:13,end:14.3,path:[[610,550],[640,550],[640,480],[910,480],[910,425]],label:'3',box:[680,400,300,52]}
    ]);

    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Similar-to-me bias: a shared hobby',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    const drift=H.effect(o,'drift')-H.effect(o,'check');
    H.part(ctx,o,'interviewer','card',hot=>{K.box(ctx,{x:65,y:110,w:1150,h:95,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Interviewer',x:85,y:150,color:hot||C.blueLt,size:40,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Enjoys weekend cycling',x:600,y:166,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    [['candidate-a','Candidate A',65],['candidate-b','Candidate B',665]].forEach(([id,label,x])=>H.part(ctx,o,id,'card',hot=>{K.box(ctx,{x:x,y:245,w:550,h:220,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:label,x:x+20,y:290,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Answer matches level 3',x:x+20,y:350,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Rating: '+(id==='candidate-b'?Math.round(3+drift):3),x:x+20,y:435,color:hot||C.amber,size:40,align:'left',weight:500,enter:'direct'});}));
    H.part(ctx,o,'shared-hobby','label',hot=>{K.text(ctx,{text:'Weekend cycling',x:685,y:392,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[1160,210],[1160,238]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});});
    H.part(ctx,o,'anchor','scale',hot=>{K.box(ctx,{x:65,y:505,w:550,h:95,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Written anchor: level 3',x:85,y:550,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Both answers match',x:85,y:590,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'drift','edge',hot=>{K.text(ctx,{text:'B: 3',x:685,y:550,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[785,538],[845,538]],stroke:hot||C.blueLt,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:'4',x:865,y:550,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'anchor-check','edge',hot=>{K.path(ctx,{points:[[925,538],[990,538]],stroke:hot||(o.u>=.82?C.amber:C.blueLt),width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:'3',x:1010,y:550,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Compare with anchor',x:685,y:595,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});});
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Invented shift; not its frequency or size in real interviews.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);

  });}
  K.register('hiringSimilarToMe',{draw});
})();
