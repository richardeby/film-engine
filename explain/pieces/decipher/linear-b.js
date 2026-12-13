/* EXPLAIN.decLinearB.draw(ctx,V,{p,t,alpha,labels,highlight})
   Kober's patterns, Ventris's reduced grid and the tripod confirmation.
   Source: decipher fact ledger D025-D049 [CAM], [DAV26], [SAL20].
   Latin syllables stand for grid signs; the tablet is schematic.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;const EX=window.EXPLAIN,H=EX.decipher,C=window.FLAT.C,F=window.FLAT;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // One sound clue travels from the ending pattern through the grid and
    // place-name reading, then the independent tripod tablet checks the result.
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Linear B: patterns to Greek',x:48,y:62,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}),6):undefined);
    H.part(ctx,o,'kober','comparison',hot=>{
      K.text(ctx,{text:'Kober',x:48,y:124,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'bu-o-no',x:48,y:173,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'bu-o-na',x:48,y:223,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      (()=>{
        K.path(ctx,{points:[[200,151],[229,151],[229,222],[200,222]],stroke:hot||C.amber,width:3,isolate:false});
      K.text(ctx,{text:['same consonant','n-'],x:48,y:276,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct',leading:42});
      })();
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:1.2,end:3.8+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[244,206],[300,206],[300,225],[426,225],[426,251]],H.progress({clock:time},1.2,3.8)),
          alpha:F.smooth(F.seg(time,1.2,1.2+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,3.8,3.8+.2*o.clockScale)))
        })
      }));
    },0);
    H.part(ctx,o,'grid','grid',hot=>{
      const x=386,y=139,w=80,h=45;
      ['-a','-i','-o'].forEach((s,i)=>K.text(ctx,{text:s,x:x+35+i*w,y:y-22,color:hot||C.blueLt,size:36,align:'center',weight:500,enter:'direct'}));
      ['','m-','n-','s-','k-'].forEach((s,i)=>K.text(ctx,{text:s,x:x-12,y:y+34+i*h,color:hot||C.blueLt,size:36,align:'right',weight:500,enter:'direct'}));
      for(let i=0;i<=3;i++)K.path(ctx,{points:[[x+i*w,y],[x+i*w,y+5*h]],stroke:hot||C.blueLt,width:2,isolate:false});
      for(let i=0;i<=5;i++)K.path(ctx,{points:[[x,y+i*h],[x+3*w,y+i*h]],stroke:hot||C.blueLt,width:2,isolate:false});
      [['a',0,0],['mi',1,1],['ni',1,2],['so',2,3],['no',2,2],['ko',2,4]].forEach(([s,col,row],i)=>{
        H.resolve(ctx,H.progress(o,3.8,4.8),[x,y,3*w,5*h],()=>K.text(ctx,{text:s,x:x+40+col*w,y:y+34+row*h,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'}));
      });
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,3.8,3.8+.3*o.clockScale),[386,229,240,45]));
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:5.2,end:7.7+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[620,341],[650,341],[650,405],[306,405],[260,417]],H.progress({clock:time},5.2,7.7)),
          alpha:F.smooth(F.seg(time,5.2,5.2+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,7.7,7.7+.2*o.clockScale)))
        })
      }));
    },1);
    H.part(ctx,o,'place-names','words',hot=>{
      H.resolve(ctx,H.progress(o,7.7,8.7),[44,364,244,174],()=>K.text(ctx,{text:['a-mi-ni-so','Amnisos','ko-no-so','Knossos'],x:48,y:398,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct',leading:44}));
      K.path(ctx,{points:[[378,382],[288,382]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,7.7,7.7+.3*o.clockScale),[44,364,244,174]));
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:9.1,end:11.8+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[272,510],[308,510],[308,541],[610,541]],H.progress({clock:time},9.1,11.8)),
          alpha:F.smooth(F.seg(time,9.1,9.1+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,11.8,11.8+.2*o.clockScale)))
        })
      }));
    },2);
    H.part(ctx,o,'timeline','timeline',hot=>{
      K.path(ctx,{points:[[720,117],[720,461]],stroke:hot||C.blueLt,width:3,isolate:false});
      [['1948',"Kober's triplets"],['1950','Kober dies'],['Feb 1952','Work Note 17'],['1 Jul 1952','BBC broadcast'],['1953','Tripod tablet']].forEach(([a,b],i)=>{
        const y=119+i*79;K.marker(ctx,{x:720,y:y,rx:5,fill:hot||C.amber,isolate:false});K.text(ctx,{text:a,x:746,y:y,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:b,x:746,y:y+38,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      });
    },3);
    H.part(ctx,o,'tripod-tablet','tablet',hot=>{
      K.box(ctx,{x:337,y:436,w:348,h:199,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'PY Ta 641',x:358,y:478,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      H.resolve(ctx,H.progress(o,11.8,12.8),[350,488,235,42],()=>K.text(ctx,{text:'ti-ri-po-de',x:358,y:523,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
      K.path(ctx,{points:[[372,551],[445,551],[431,575],[386,575],[372,551]],stroke:hot||C.tealLt,width:4,isolate:false});
      K.path(ctx,{points:[[389,575],[381,615]],stroke:hot||C.tealLt,width:4,isolate:false});K.path(ctx,{points:[[408,575],[408,615]],stroke:hot||C.tealLt,width:4,isolate:false});K.path(ctx,{points:[[430,575],[440,615]],stroke:hot||C.tealLt,width:4,isolate:false});
      (()=>{
        H.resolve(ctx,H.progress(o,12.8,13.5),[490,550,40,54],()=>K.text(ctx,{text:'2',x:495,y:596,color:hot||C.amber,size:44,align:'left',weight:500,enter:'direct'}));
      })();
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,11.8,11.8+.3*o.clockScale),[337,436,348,199]));
    },4);
    H.part(ctx,o,'linear-a-limit','card',hot=>{
      K.box(ctx,{x:720,y:527,w:510,h:108,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:['Linear A: no trios,','no known language'],x:742,y:570,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:42});
    },5);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Schematic tablet; reduced grid; a few steps.'],x:48,y:686,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:42}),7):undefined);
  });}K.register('decLinearB',{draw});
})();
