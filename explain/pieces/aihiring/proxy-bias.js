/* EXPLAIN.aihProxyBias.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four stand-in inputs and the recruiting-tool timeline reported by Reuters.
   Source: aihiring fact ledger A017-A034 [UP18], [HW21], [PA804], [RT18]. Invented input layout.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Four stand-ins reach the same absent group, one at a time. The four
    // accumulating marks are illustrative links, not measured strengths.
    o.beats=[190,248,306,364].map((y,i)=>({key:'proxy'+i,owner:'hidden-group',start:1.6+i*3.3,end:3.5+i*3.3,
      route:[[380,y],[845,y],[875,280]],target:[890,210,325,145],grow:.65}));
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'AI hiring: stand-in inputs',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'training-data','card',hot=>{
      K.box(ctx,{x:64,y:105,w:750,h:335,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Training data: past hires (fictional)',x:84,y:150,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
    },0);
    const rows=[['zip-code','Zip code',190],['school','School',248],['work-gap','Work gap',306],['word-choice','Word choice',364]];
    rows.forEach(([id,label,y],i)=>H.part(ctx,o,id,'input',hot=>{
      K.box(ctx,{x:84,y:y-26,w:285,h:48,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:label,x:100,y:y+10,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      if(i===3)K.text(ctx,{text:'"women\'s", "executed", "captured"',x:100,y:421,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      ctx.save();ctx.globalAlpha*=.28;ctx.setLineDash([8,8]);K.path(ctx,{points:[[380,y],[845,y],[875,280]],stroke:hot||C.amber,width:3,isolate:false});ctx.restore();
    },i+1));
    H.part(ctx,o,'hidden-group','label',hot=>{
      ctx.save();ctx.setLineDash([8,8]);K.box(ctx,{x:890,y:210,w:325,h:145,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});ctx.restore();
      ['Group','(not in the data)'].forEach((s,i)=>K.text(ctx,{text:s,x:910,y:260+i*48,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
      for(let i=0;i<4;i++)K.path(ctx,{points:[[912+i*72,333],[968+i*72,333]],stroke:hot||C.amber,width:5,p:H.effect(o,'proxy'+i),trim:true,isolate:false});
    },5);
    H.part(ctx,o,'timeline','timeline',hot=>{
      K.text(ctx,{text:'Amazon: Reported by Reuters',x:64,y:493,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[84,532],[1195,532]],stroke:hot||C.blueLt,width:3,isolate:false});
      const items=[['2014','build starts'],['2015','bias noticed'],['early 2017','team disbanded'],['October 2018','report published']];
      items.forEach(([date,event],i)=>(()=>{const x=64+i*295;K.marker(ctx,{x:x+20,y:532,rx:7,fill:hot||C.amber,isolate:false});K.text(ctx,{text:date,x:x,y:585,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:event,x:x,y:632,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});})());
      if(o.labels)(()=>K.text(ctx,{text:'Separate inputs; links have invented strengths.',x:64,y:694,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'}))();
    },6);
  });}
  K.register('aihProxyBias',{draw});
})();
