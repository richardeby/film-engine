/* EXPLAIN.aihProxyBias.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four stand-in inputs and the recruiting-tool timeline reported by Reuters.
   Source: aihiring fact ledger A017-A034 [UP18], [HW21], [PA804], [RT18]. Invented input layout.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Four stand-ins reach the same absent group, one at a time. The four
    // accumulating marks are illustrative links, not measured strengths.
    o.beats=[190,248,306,364].map((y,i)=>({key:'proxy'+i,owner:'hidden-group',start:1.6+i*3.3,end:3.5+i*3.3,
      route:[[380,y],[845,y],[875,280]],target:[890,210,325,145],grow:.65}));
    H.title(ctx,o,'AI hiring: stand-in inputs');
    H.part(ctx,o,'training-data','card',hot=>{
      H.box(ctx,64,105,750,335,hot||C.blueLt);
      H.text(ctx,'Training data: past hires (fictional)',84,150,hot||C.tealLt);
    },0);
    const rows=[['zip-code','Zip code',190],['school','School',248],['work-gap','Work gap',306],['word-choice','Word choice',364]];
    rows.forEach(([id,label,y],i)=>H.part(ctx,o,id,'input',hot=>{
      H.box(ctx,84,y-26,285,48,hot||C.tealLt);H.text(ctx,label,100,y+10,hot||C.text);
      if(i===3)H.text(ctx,'"women\'s", "executed", "captured"',100,421,hot||C.text);
      ctx.save();ctx.globalAlpha*=.28;ctx.setLineDash([8,8]);H.line(ctx,[[380,y],[845,y],[875,280]],hot||C.amber);ctx.restore();
    },i+1));
    H.part(ctx,o,'hidden-group','label',hot=>{
      ctx.save();ctx.setLineDash([8,8]);H.box(ctx,890,210,325,145,hot||C.blueLt);ctx.restore();
      ['Group','(not in the data)'].forEach((s,i)=>H.text(ctx,s,910,260+i*48,hot||C.text));
      for(let i=0;i<4;i++)H.growLine(ctx,[[912+i*72,333],[968+i*72,333]],H.effect(o,'proxy'+i),hot||C.amber,5);
    },5);
    H.part(ctx,o,'timeline','timeline',hot=>{
      H.text(ctx,'Amazon: Reported by Reuters',64,493,hot||C.tealLt);
      H.line(ctx,[[84,532],[1195,532]],hot||C.blueLt);
      const items=[['2014','build starts'],['2015','bias noticed'],['early 2017','team disbanded'],['October 2018','report published']];
      items.forEach(([date,event],i)=>H.reveal(ctx,o,.76+i*.04,()=>{const x=64+i*295;H.dot(ctx,x+20,532,7,hot||C.amber);H.text(ctx,date,x,585,hot||C.amber);H.text(ctx,event,x,632,hot||C.text);}));
      if(o.labels)H.reveal(ctx,o,.96,()=>H.text(ctx,'Separate inputs; links have invented strengths.',64,694,hot||C.textDim),0);
    },6);
  });}
  H.register('aihProxyBias',{draw});
})();
