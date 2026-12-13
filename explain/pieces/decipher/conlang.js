/* EXPLAIN.decConlang.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four building blocks, invented Velan and the clues decipherers recover.
   Source: decipher fact ledger D113-D139 [LCK], [UCL], [KLI], [TED19], [HOL22], [FIM16], [CAM], [DAV26].
   Velan, its letter shapes, rule and words are fictional teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Sounds feed writing, then grammar. Two applications of the same ending
    // rule produce taro and tari; the historical examples remain context.
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Create a language',x:48,y:62,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}),6):undefined);
    H.part(ctx,o,'sounds','block',hot=>{
      K.box(ctx,{x:48,y:98,w:280,h:150,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Sounds',x:64,y:141,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'t, r, n, a, i, o',x:64,y:208,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Velan (fictional)',x:48,y:287,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:1.2,end:3.6+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[306,215],[336,215],[336,263],[484,263],[484,222]],H.progress({clock:time},1.2,3.6)),
          alpha:F.smooth(F.seg(time,1.2,1.2+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,3.6,3.6+.2*o.clockScale)))
        })
      }));
    },0);
    H.part(ctx,o,'writing','block',hot=>{
      K.box(ctx,{x:344,y:98,w:280,h:150,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Writing',x:360,y:141,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      H.resolve(ctx,H.progress(o,3.6,4.3),[370,175,194,38],()=>[0,1,2].forEach(i=>H.sign(ctx,374+i*78,179,i,hot||C.text)));
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,3.6,3.6+.3*o.clockScale),[344,98,280,150]));
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:4.7,end:6.9+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[602,215],[632,215],[632,263],[780,263],[780,233]],H.progress({clock:time},4.7,6.9)),
          alpha:F.smooth(F.seg(time,4.7,4.7+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,6.9,6.9+.2*o.clockScale)))
        })
      }));
    },1);
    H.part(ctx,o,'grammar','block',hot=>{
      K.box(ctx,{x:640,y:98,w:280,h:150,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Grammar',x:656,y:141,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      H.resolve(ctx,H.progress(o,6.9,7.6),[652,151,256,88],()=>K.text(ctx,{text:['-o one,','-i many'],x:656,y:187,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:42}));
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,6.9,6.9+.3*o.clockScale),[640,98,280,150]));
      ['-o','-i'].forEach((s,i)=>H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:8+i*3,end:(10+i*3)+.2*o.clockScale,trail:.25*o.clockScale,
        label:s||undefined,color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[864,174+i*36],[898,174+i*36],[898,266],[1208,266],[1208,174+i*36]],H.progress({clock:time},8+i*3,10+i*3)),
          alpha:F.smooth(F.seg(time,8+i*3,(8+i*3)+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,10+i*3,(10+i*3)+.2*o.clockScale)))
        })
      })));
    },2);
    H.part(ctx,o,'words','block',hot=>{
      K.box(ctx,{x:936,y:98,w:296,h:150,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Words',x:952,y:141,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      ['taro "stone"','tari "stones"'].forEach((s,i)=>{
        H.resolve(ctx,H.progress(o,10+i*3,10.7+i*3),[948,151+i*42,280,42],()=>K.text(ctx,{text:s,x:952,y:187+i*42,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
        H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,10+i*3,(10+i*3)+.3*o.clockScale),[940,151+i*42,288,43]));
      });
    },3);
    H.part(ctx,o,'language-examples','cards',hot=>{
      K.text(ctx,{text:'A priori (Solresol)',x:48,y:327,color:hot||C.blueLt,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'A posteriori (Esperanto)',x:1232,y:327,color:hot||C.blueLt,size:36,align:'right',weight:500,enter:'direct'});
      K.path(ctx,{points:[[48,354],[1232,354]],stroke:hot||C.blueLt,width:4,isolate:false});K.marker(ctx,{x:48,y:354,rx:5,fill:hot||C.amber,isolate:false});K.marker(ctx,{x:1232,y:354,rx:5,fill:hot||C.amber,isolate:false});
      [['Klingon, Marc Okrand','dictionary 1985'],['Dothraki, David J. Peterson','2009'],['Esperanto, L. L. Zamenhof','1887'],['Elvish (Quenya, Sindarin)','J. R. R. Tolkien']].forEach((lines,i)=>{
        const x=48+(i%2)*600,y=374+Math.floor(i/2)*91;K.box(ctx,{x:x,y:y,w:584,h:83,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:lines,x:x+12,y:y+34,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:38});
      });
    },4);
    H.part(ctx,o,'decipherment-mirror','comparison',hot=>{
      [['Sounds','Linear B values'],['Writing','87 signs =','syllabary'],['Grammar',"Kober's triplets"],['Words','ku-ro = total']].forEach((lines,i)=>(()=>{
        const x=48+i*296;K.path(ctx,{points:[[x+140,560],[x+140,580]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:lines,x:x+12,y:619,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:38});
      })());
    },5);
  });}K.register('decConlang',{draw});
})();
