/* EXPLAIN.hiringQuestionTypes.draw(ctx,V,{p,t,alpha,labels,highlight})
   Past behavior and imagined responses feed a common kind of rating scale.
   Source: hiring fact ledger F016-F028 [OPM08], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1].flatMap(i=>{const x=i?940:340,start=1.5+i*6;return [
      {key:'question'+i,owner:'timeline',target:i?'situational':'behavioral',start,arrive:start+2,end:start+2.8,path:[[i?1110:170,170],[x,170],[x,215]],box:[i?665:65,215,550,260]},
      {key:'rated'+i,owner:'rating-scale',target:'rating-scale',start:start+2.8,arrive:start+4.8,end:start+5.6,path:[[x,475],[x,605],[i?820:460,605]],box:[460,580,360,100]}
    ];}));

    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Behavioral and situational questions',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'timeline','axis',hot=>{K.path(ctx,{points:[[95,160],[1185,160]],stroke:hot||C.blueLt,width:3,isolate:false});K.text(ctx,{text:'Real past event',x:80,y:130,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Now',x:640,y:130,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});K.text(ctx,{text:'Imagined event',x:930,y:130,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.marker(ctx,{x:640,y:160,rx:8,fill:hot||C.amber,isolate:false});K.path(ctx,{points:[[355,205],[355,170],[170,170]],stroke:hot||C.amber,width:3,isolate:false});K.path(ctx,{points:[[925,205],[925,170],[1110,170]],stroke:hot||C.amber,width:3,isolate:false});});
    H.part(ctx,o,'behavioral','card',hot=>{K.box(ctx,{x:65,y:215,w:550,h:260,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Behavioral',x:85,y:260,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});['Tell me about a time a','customer was upset with','you. What did you do,','and what happened?'].forEach((s,i)=>K.text(ctx,{text:s,x:85,y:310+i*44,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));});
    H.part(ctx,o,'situational','card',hot=>{K.box(ctx,{x:665,y:215,w:550,h:260,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Situational',x:685,y:260,color:hot||C.blueLt,size:40,align:'left',weight:500,enter:'direct'});['A customer calls, angry','that an order is a week','late. What would you do?'].forEach((s,i)=>K.text(ctx,{text:s,x:685,y:310+i*44,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));});
    H.part(ctx,o,'past-premise','label',hot=>{K.text(ctx,{text:'Past behavior predicts',x:85,y:520,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'future behavior',x:85,y:563,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'future-premise','label',hot=>{K.text(ctx,{text:'Intentions are tied',x:685,y:520,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'to behavior',x:685,y:563,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'rating-scale','scale',hot=>{K.path(ctx,{points:[[340,580],[340,605],[450,605]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.path(ctx,{points:[[940,580],[940,605],[830,605]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.box(ctx,{x:460,y:580,w:360,h:100,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Rating scale',x:640,y:620,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});K.text(ctx,{text:'Example answers',x:640,y:661,color:hot||C.textDim,size:36,align:'center',weight:500,enter:'direct'});(()=>{K.path(ctx,{points:[[480,671],[480+320,671]],stroke:C.blue,width:3,isolate:false});if((H.effect(o,'rated0')+H.effect(o,'rated1'))/2>0)K.path(ctx,{points:[[480,671],[480+320*(H.effect(o,'rated0')+H.effect(o,'rated1'))/2,671]],stroke:hot||C.tealLt,width:5,isolate:false});})();});

  });}
  K.register('hiringQuestionTypes',{draw});
})();
