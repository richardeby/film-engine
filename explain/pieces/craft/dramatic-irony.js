/* EXPLAIN.craftDramaticIrony.draw(ctx,V,{p,t,alpha,labels,highlight})
   How a writer builds dramatic irony, as Flow (EXPLAIN.motion.mover), using
   the plot of Romeo and Juliet, Act 4 to Act 5. One fact token at a time:
   the Friar's plan ("she will only seem dead") reaches the audience; his
   letter carrying the same fact to Romeo is stopped on the road (Friar John
   is sealed in, Act 5 Scene 2); Balthasar's news "Juliet is dead" reaches
   Romeo instead (Act 5 Scene 1); Romeo acts on what his panel says and goes
   to the tomb. The two "knows" panels end different: that gap is the irony.
   Schematic figures and routes. Source: craft ledger C021-C027, C070-C074.
   Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  // Beat clock (seconds of the 16 s page): one mover at a time.
  const T={plan:[2,3.6],letter:[4.6,6.4],stop:[6.4,8.2],news:[8.6,10.6],walk:[11.2,13.8]};
  const ROAD=228,LANE=452,HOUSE={x:590,y:186,w:140,h:78},FRIAR=140,ROMEO0=1130,ROMEO1=610;
  const stages=[[0,'Who knows what: Act 4 to Act 5'],[2,'Act 4: the Friar\'s plan reaches you'],
    [4.6,'His letter sets out to tell Romeo'],[6.4,'Act 5, Scene 2: the letter is stopped'],
    [8.6,'Act 5, Scene 1: Balthasar\'s false news'],[11.2,'Romeo acts on it: he goes to the tomb'],
    [14,'The writer tells you, and keeps it from him']];
  const done=(o,key)=>o.clock>=T[key][1];
  function person(c,x,color,robe){
    K.marker(c,{x,y:300,rx:28,fill:color,isolate:true});
    if(robe){c.save();c.fillStyle=color;c.beginPath();c.moveTo(x-26,334);c.lineTo(x+26,334);c.lineTo(x+46,500);c.lineTo(x-46,500);c.closePath();c.fill();c.restore();}
    else{K.box(c,{x:x-30,y:334,w:60,h:96,radius:22,fill:color,stroke:null,isolate:true});
      for(const dx of [-14,14])K.path(c,{points:[[x+dx,424],[x+dx,496]],stroke:color,width:22,cap:'round',isolate:true});}
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,walk=F.smooth(F.seg(t,...T.walk)),rx=F.lerp(ROMEO0,ROMEO1,walk);
    H.title(ctx,o,'Dramatic irony: how a writer builds it');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).pop()[1]);
    // Routes first, so figures and tokens sit on top of them.
    H.part(ctx,o,'letter-road','route',hot=>{
      c(ctx,()=>{ctx.setLineDash([14,12]);K.path(ctx,{points:[[200,ROAD],[1090,ROAD]],stroke:hot||C.tealDk,width:5,isolate:true});});
      // Friar John's house, sealed by the town's searchers: the letter's road runs through it.
      K.box(ctx,{x:HOUSE.x,y:HOUSE.y+24,w:HOUSE.w,h:HOUSE.h-24,radius:4,fill:C.dusk,stroke:hot||C.blue,width:3,isolate:true});
      c(ctx,()=>{ctx.fillStyle=hot||C.blue;ctx.beginPath();ctx.moveTo(HOUSE.x-10,HOUSE.y+26);ctx.lineTo(HOUSE.x+HOUSE.w/2,HOUSE.y-6);ctx.lineTo(HOUSE.x+HOUSE.w+10,HOUSE.y+26);ctx.closePath();ctx.fill();});
      const sealed=done(o,'letter')?F.smooth(F.seg(t,T.stop[0],T.stop[0]+.5)):0;
      for(const s of [1,-1])K.path(ctx,{points:[[HOUSE.x+44,HOUSE.y+34],[HOUSE.x+96,HOUSE.y+70]].map(([x,y])=>s>0?[x,y]:[2*HOUSE.x+HOUSE.w-x,y]),stroke:hot||H.mix(C.blueLt,C.coral,sealed),width:7,isolate:true});
      if(o.labels)H.text(ctx,'Friar John',HOUSE.x+HOUSE.w/2,176,{align:'center',color:hot||C.textDim});
      // The road past the house: the letter never travels it.
      if(sealed>0){c(ctx,()=>{ctx.setLineDash([14,12]);K.path(ctx,{points:[[HOUSE.x+HOUSE.w+12,ROAD],[1090,ROAD]],stroke:hot||H.mix(C.tealDk,C.coral,sealed),width:5,isolate:true});});
        H.text(ctx,'Never arrives',770,212,{color:hot||H.mix(C.navy,C.coral,sealed)});}
    });
    H.part(ctx,o,'news-road','route',hot=>c(ctx,()=>{ctx.setLineDash([14,12]);K.path(ctx,{points:[[540,LANE],[1070,LANE]],stroke:hot||C.tealDk,width:5,isolate:true});}));
    H.part(ctx,o,'friar','figure',hot=>{person(ctx,FRIAR,hot||C.blue,true);H.text(ctx,'Friar Laurence',64,176,{color:hot||C.text});});
    H.part(ctx,o,'tomb','figure',hot=>{
      K.box(ctx,{x:250,y:468,w:280,h:40,radius:8,fill:C.dusk,stroke:null,isolate:true});
      K.path(ctx,{points:[[282,446],[470,446]],stroke:hot||C.blueLt,width:40,cap:'round',isolate:true});
      K.marker(ctx,{x:500,y:436,rx:24,fill:hot||C.blueLt,isolate:true});
      H.text(ctx,'Juliet\'s tomb',250,402,{color:hot||C.text});
    });
    H.part(ctx,o,'romeo','figure',hot=>{person(ctx,rx,hot||C.tealLt,false);
      H.text(ctx,'Mantua',1216,176,{align:'right',color:hot||C.text});});
    // The two "knows" panels: each fills only when a token lands on it.
    H.part(ctx,o,'audience','audience',hot=>{
      K.box(ctx,{x:64,y:556,w:266,h:94,radius:14,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true});
      for(let i=0;i<5;i++)K.marker(ctx,{x:96+i*50,y:622,rx:16,fill:hot||C.textDim,isolate:true});
      H.text(ctx,'The audience',80,592,{color:hot||C.text});
    });
    H.part(ctx,o,'audience-knows','panel',hot=>{
      const got=done(o,'plan');
      K.box(ctx,{x:350,y:556,w:430,h:94,radius:14,fill:C.navy,stroke:hot||(got?C.amber:C.blue),width:got?4:3,isolate:true});
      H.text(ctx,'You know:',368,592,{color:hot||C.textDim});
      H.text(ctx,got?'She only seems dead':'?',368,634,{color:hot||(got?C.amber:C.textDim)});
    });
    H.part(ctx,o,'romeo-knows','panel',hot=>{
      const got=done(o,'news');
      K.box(ctx,{x:800,y:556,w:416,h:94,radius:14,fill:C.navy,stroke:hot||(got?C.coral:C.blue),width:got?4:3,isolate:true});
      H.text(ctx,'Romeo knows:',818,592,{color:hot||C.textDim});
      H.text(ctx,got?'Juliet is dead':'?',818,634,{color:hot||(got?C.coral:C.textDim)});
    });
    // The stopped letter is a retained result, so it is a real part.
    H.part(ctx,o,'stopped','mark',hot=>{if(!done(o,'letter'))return;
      K.box(ctx,{x:HOUSE.x-172,y:ROAD-24,w:160,h:48,radius:24,fill:hot?C.amberCore:C.coral,stroke:hot||C.amberCore,width:2,isolate:true});
      H.text(ctx,'Stopped',HOUSE.x-92,ROAD+12,{align:'center',weight:600,color:C.ink});});
    // Tokens in flight (transient ink, not parts) and their arrivals.
    M.mover(ctx,t,{start:T.plan[0],end:T.plan[1],path:[[FRIAR+30,470],[FRIAR+40,520],[200,548]]});
    M.mover(ctx,t,{start:T.letter[0],end:T.letter[1],path:[[FRIAR+40,330],[210,ROAD],[HOUSE.x-82,ROAD]]});
    M.mover(ctx,t,{start:T.news[0],end:T.news[1],path:[[540,LANE],[1070,LANE]]});
    M.arrival(ctx,F.seg(t,T.plan[1],T.plan[1]+.6),{x:350,y:556,w:430,h:94});
    M.arrival(ctx,F.seg(t,T.letter[1],T.letter[1]+.8),{x:HOUSE.x-8,y:HOUSE.y-12,w:HOUSE.w+16,h:HOUSE.h+20},{color:C.coral});
    M.arrival(ctx,F.seg(t,T.news[1],T.news[1]+.6),{x:800,y:556,w:416,h:94},{color:C.coral});
    const end=t>=T.walk[1];
    H.part(ctx,o,'gap','label',hot=>H.text(ctx,end?'You know what he doesn\'t. That gap is dramatic irony.':'Watch what reaches each panel',64,694,{color:hot||(end?C.amber:C.textDim)}));
  });}
  const c=(ctx,fn)=>{ctx.save();try{fn();}finally{ctx.restore();}};
  K.register('craftDramaticIrony',{draw});
})();
