/* EXPLAIN.hiringScorecard.draw(ctx,V,{p,t,alpha,labels,highlight})
   Independent ratings precede discussion and agreed ratings; agreement is not an average.
   Source: hiring fact ledger F063-F074 [UTEP], [OPM08], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1,2,3].flatMap(i=>{const y=370+i*65,start=1.5+i*3.2;return [
      {key:'discussion'+i,owner:'discussion',target:'discussion',start,arrive:start+1.4,end:start+1.8,path:[[540,y+7],[740,y+7],[940,y+7],[1010,y+7],[1010,610]],box:[930,600,270,46]},
      {key:'agreed'+i,owner:'agreed',target:'agreed',start:start+1.8,arrive:start+2.6,end:start+3.15,path:[[1010,610],[1180,610],[1180,y-14],[1140,y-14]],label:String([4,3,4,3][i]),box:[1100,y-36,80,56]}
    ];}));

    H.title(ctx,o,'Interview scorecard');
    H.part(ctx,o,'anchors','scale',hot=>{H.text(ctx,'Communication: anchored scale, 1 to 5',65,125,hot||C.tealLt);const a=[['1','Hard to follow'],['3','Clear with some prompting'],['5','Clear, concise, fits the listener']];a.forEach(([v,s],i)=>{H.text(ctx,v,85,172+i*43,hot||C.amber);H.text(ctx,s,145,172+i*43,hot||C.text);});});
    const names=['Communication','Problem solving','Teamwork','Planning'],ys=[370,435,500,565];
    H.part(ctx,o,'competencies','grid',hot=>{H.text(ctx,'Competency',65,320,hot||C.textDim);names.forEach((s,i)=>{H.text(ctx,s,65,ys[i],hot||C.text);H.line(ctx,[[65,ys[i]+16],[1215,ys[i]+16]],hot||C.blue,2);});});
    [[4,3,4,2],[4,2,4,3],[3,3,4,3]].forEach((values,j)=>H.part(ctx,o,'rater-'+(j+1),'column',hot=>{const x=540+j*200;H.text(ctx,'Rater '+(j+1),x,320,hot||C.blueLt,36,'center');values.forEach((v,i)=>H.text(ctx,v,x,ys[i],hot||C.text,40,'center'));}));
    H.part(ctx,o,'discussion','edge',hot=>{H.text(ctx,'Independent ratings',480,635,hot||C.textDim);H.arrow(ctx,[[855,623],[920,623]],hot||C.amber);H.text(ctx,'Discuss',945,635,hot||C.amber);});
    H.part(ctx,o,'agreed','column',hot=>{H.text(ctx,'Agreed',1140,320,hot||C.tealLt,36,'center');[4,3,4,3].forEach((v,i)=>{const u=H.effect(o,'agreed'+i);H.text(ctx,Math.round(v*u),1140,ys[i],hot||C.amber,40,'center');});});
    if(o.labels)H.part(ctx,o,'limits','label',hot=>H.text(ctx,'One invented candidate; agreed ratings follow discussion',65,685,hot||C.textDim));

  });}
  H.register('hiringScorecard',{draw});
})();
