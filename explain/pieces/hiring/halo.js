/* EXPLAIN.hiringHalo.draw(ctx,V,{p,t,alpha,labels,highlight})
   Communication spreads to other ratings, then each is rated from its own notes.
   Source: hiring fact ledger F040-F051 [OPM08], [T20], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[1,2,3].map((i)=>({key:'bias'+i,owner:'halo',target:['','problem-solving','planning','teamwork'][i],start:1.5+(i-1)*2,arrive:2.8+(i-1)*2,end:3.5+(i-1)*2,path:[[1165,210],[1225,210],[1225,210+i*95],[1120,210+i*95]],box:[1105,170+i*95,100,80]})).concat(
      [1,2,3].map(i=>({key:'own'+i,owner:'evidence-ratings',target:['','problem-solving','planning','teamwork'][i],start:8+(i-1)*2,arrive:9.2+(i-1)*2,end:10+(i-1)*2,path:[[1020,210+i*95],[1090,210+i*95],[1120,210+i*95]],box:[1105,170+i*95,100,80]}))));

    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Halo effect: one rating colors the others',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    const values=[5,...[2,3,4].map((v,i)=>v+([2,1,1][i])*(H.effect(o,'bias'+(i+1))-H.effect(o,'own'+(i+1))))];
    const rows=[['communication','Communication','Clear, confident answers'],['problem-solving','Problem solving','Missed the main cause'],['planning','Planning','Plan had no timeline'],['teamwork','Teamwork','Shared credit, asked for input']];
    rows.forEach(([id,name,note],i)=>H.part(ctx,o,id,'row',hot=>{const y=170+i*95;K.box(ctx,{x:65,y:y,w:1150,h:80,fill:C.navy,stroke:hot||(i===0?C.amber:C.blueLt),radius:14,width:3,isolate:false});K.text(ctx,{text:name,x:85,y:y+50,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:note,x:440,y:y+50,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:Math.round(values[i]),x:1165,y:y+52,color:hot||C.amber,size:42,align:'center',weight:500,enter:'direct'});}));
    H.part(ctx,o,'halo','effect',hot=>{const c=hot||C.amber;if(o.labels&&o.u>=.94)K.text(ctx,{text:'One invented candidate; ratings 1 to 5',x:65,y:135,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});ctx.save();ctx.globalAlpha*=.2;K.path(ctx,{points:[[1230,210],[1240,210],[1240,495],[1230,495]],stroke:c,width:6,isolate:false});ctx.restore();});
    H.part(ctx,o,'evidence-ratings','label',hot=>{K.text(ctx,{text:"Re-rate from each competency's own notes",x:65,y:575,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});});
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['One strong impression; the rating shift is invented.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);

  });}
  K.register('hiringHalo',{draw});
})();
