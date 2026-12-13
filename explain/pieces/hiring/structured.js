/* EXPLAIN.hiringStructured.draw(ctx,V,{p,t,alpha,labels,highlight})
   Same questions, order, agreed answers and scale compared with a loose interview.
   Source: hiring fact ledger F001-F015 [OPM08], [OPMQ], [L14], [S22]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1,2].flatMap(i=>{const x=145+i*170,start=1.5+i*4;return [
      {key:'answer'+i,owner:'questions',target:'questions',start,arrive:start+1.4,end:start+2,path:[[337,315],[337,323],[x,323],[x,350]],box:[x-60,333,120,60]},
      {key:'score'+i,owner:'scale',target:'scale',start:start+2,arrive:start+3.2,end:start+3.8,path:[[x,393],[x,435]],box:[85,424,500,60]}
    ];}));

    H.title(ctx,o,'Structured and unstructured interviews');
    H.part(ctx,o,'structured','card',hot=>{H.box(ctx,55,100,565,435,hot||C.tealLt);H.text(ctx,'Structured',80,145,hot||C.tealLt,40);});
    H.part(ctx,o,'unstructured','card',hot=>{H.box(ctx,650,100,575,435,hot||C.blueLt);H.text(ctx,'Unstructured',675,145,hot||C.blueLt,40);
      ['A: different questions','B: different questions','C: different questions'].forEach((s,i)=>H.text(ctx,s,675,205+i*55,hot||C.text,36));
      H.text(ctx,'Rating scale not required',675,410,hot||C.text);H.text(ctx,'Acceptable answers',675,465,hot||C.text);H.text(ctx,'need not be agreed',675,508,hot||C.text);
    });
    H.part(ctx,o,'questions','card',hot=>{
      H.box(ctx,80,165,515,150,hot||C.blueLt);
      ['Tell me about a time a','project fell behind.','What did you do?'].forEach((s,i)=>H.text(ctx,s,95,205+i*43,hot||C.text));
      H.reveal(ctx,o,.28,()=>['A','B','C'].forEach((s,i)=>{const x=145+i*170;H.box(ctx,x-60,333,120,60,hot||C.blueLt);H.text(ctx,s,x-43,374,hot||C.text);H.line(ctx,[[x,350],[x+40*H.effect(o,'answer'+i),350]],hot||C.textDim);H.line(ctx,[[x,373],[x+40*H.effect(o,'answer'+i),373]],hot||C.textDim);H.line(ctx,[[x,400],[x,430]],hot||C.blueLt);}));
      if(o.labels)H.text(ctx,'Same questions, same order',85,565,hot||C.textDim);
    });
    H.part(ctx,o,'scale','scale',hot=>{const u=[0,1,2].reduce((n,i)=>n+H.effect(o,'score'+i),0)/3;if(u<1)H.line(ctx,[[100,435],[570,435]],hot||C.blue,5);H.line(ctx,[[100,435],[100+470*u,435]],hot||C.tealLt,5);H.text(ctx,'One shared rating scale',100,473,hot||C.text);});
    H.part(ctx,o,'agreed-answers','label',hot=>H.text(ctx,'Agreed acceptable answers',85,515,hot||C.text));
    H.part(ctx,o,'job-analysis','card',hot=>{H.box(ctx,80,585,515,95,hot||C.tealLt);H.text(ctx,'Job analysis',95,623,hot||C.text);H.text(ctx,'Tasks and competencies',95,666,hot||C.textDim);});
    H.part(ctx,o,'evidence','label',hot=>{H.text(ctx,'Structured .42',675,565,hot||C.amber);H.text(ctx,'Unstructured .19',675,608,hot||C.amber);if(o.labels&&o.u>=.94){H.text(ctx,'2022: average validity',675,651,hot||C.textDim);H.text(ctx,'Across studies; not accuracy',675,694,hot||C.textDim);}});

  });}
  H.register('hiringStructured',{draw});
})();
