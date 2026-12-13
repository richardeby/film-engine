/* EXPLAIN.hiringScorecard.draw(ctx,V,{p,t,alpha,labels,highlight})
   Independent ratings precede discussion and agreed ratings; agreement is not an average.
   Source: hiring fact ledger F063-F074 [UTEP], [OPM08], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1,2,3].flatMap(i=>{const y=370+i*65,start=1.5+i*3.2;return [
      {key:'discussion'+i,owner:'discussion',target:'discussion',start,arrive:start+1.4,end:start+1.8,path:[[540,y+7],[740,y+7],[940,y+7],[1010,y+7],[1010,610]],box:[930,600,270,46]},
      {key:'agreed'+i,owner:'agreed',target:'agreed',start:start+1.8,arrive:start+2.6,end:start+3.15,path:[[1010,610],[1180,610],[1180,y-14],[1140,y-14]],label:String([4,3,4,3][i]),box:[1100,y-36,80,56]}
    ];}));

    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Interview scorecard',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'anchors','scale',hot=>{K.text(ctx,{text:'Communication: anchored scale, 1 to 5',x:65,y:125,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});const a=[['1','Hard to follow'],['3','Clear with some prompting'],['5','Clear, concise, fits the listener']];a.forEach(([v,s],i)=>{K.text(ctx,{text:v,x:85,y:172+i*43,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:s,x:145,y:172+i*43,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});});
    const names=['Communication','Problem solving','Teamwork','Planning'],ys=[370,435,500,565];
    H.part(ctx,o,'competencies','grid',hot=>{K.text(ctx,{text:'Competency',x:65,y:320,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});names.forEach((s,i)=>{K.text(ctx,{text:s,x:65,y:ys[i],color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[65,ys[i]+16],[1215,ys[i]+16]],stroke:hot||C.blue,width:2,isolate:false});});});
    [[4,3,4,2],[4,2,4,3],[3,3,4,3]].forEach((values,j)=>H.part(ctx,o,'rater-'+(j+1),'column',hot=>{const x=540+j*200;K.text(ctx,{text:'Rater '+(j+1),x:x,y:320,color:hot||C.blueLt,size:36,align:'center',weight:500,enter:'direct'});values.forEach((v,i)=>K.text(ctx,{text:v,x:x,y:ys[i],color:hot||C.text,size:40,align:'center',weight:500,enter:'direct'}));}));
    H.part(ctx,o,'discussion','edge',hot=>{K.text(ctx,{text:'Independent ratings',x:480,y:635,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[855,623],[920,623]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:'Discuss',x:945,y:635,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'agreed','column',hot=>{K.text(ctx,{text:'Agreed',x:1140,y:320,color:hot||C.tealLt,size:36,align:'center',weight:500,enter:'direct'});[4,3,4,3].forEach((v,i)=>{const u=H.effect(o,'agreed'+i);K.text(ctx,{text:Math.round(v*u),x:1140,y:ys[i],color:hot||C.amber,size:40,align:'center',weight:500,enter:'direct'});});});
    if(o.labels)H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:'One invented candidate; agreed ratings follow discussion',x:65,y:685,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'}));

  });}
  K.register('hiringScorecard',{draw});
})();
