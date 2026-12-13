/* EXPLAIN.decLinearA.draw(ctx,V,{p,t,alpha,labels,highlight})
   Linear A: finds, approximate counts, borrowed values and unresolved language.
   Source: decipher fact ledger D001-D024 [SC20], [SAL20], [DAV26], [CONV26].
   Invented tablet; schematic signs and map, not reproductions.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Three entries feed the same accumulator; the context stays stationary.
    const entries=[{start:1.2,end:4.1,n:10},{start:5.1,end:8,n:5},{start:9,end:12.2,n:7}];
    const total=entries.reduce((sum,r)=>sum+r.n*H.progress(o,r.end,r.end+.9),0);
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Linear A: not deciphered',x:48,y:62,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}),6):undefined);
    H.part(ctx,o,'find-map','map',hot=>{
      K.text(ctx,{text:'Most Linear A finds',x:48,y:115,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[52,155],[112,142],[172,151],[224,147],[294,158],[312,172],[251,182],[177,177],[120,181],[63,169],[52,155]],stroke:hot||C.tealLt,width:4,isolate:false});
      K.text(ctx,{text:'Crete',x:340,y:176,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:['Aegean islands','Mainland Greece (sporadic)','Western Anatolia (sporadic)','Levant (sporadic)'],x:48,y:222,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:39});
    },0);
    H.part(ctx,o,'date','timeline',hot=>{
      K.path(ctx,{points:[[48,377],[584,377]],stroke:hot||C.blueLt,width:5,isolate:false});
      K.text(ctx,{text:'c. 1800-1450 BCE',x:48,y:420,color:hot||C.blueLt,size:36,align:'left',weight:500,enter:'direct'});
    },1);
    H.part(ctx,o,'counts','tiles',hot=>{
      [[90,79,['About 1,400 documents','(counts vary)']],[176,44,['About 7,500 characters']],[227,79,['~180 simple signs,','~164 complex, ~30 fractions']],[313,75,['Linear B: about 6,000','documents']]].forEach(([y,h,lines])=>{
        K.box(ctx,{x:650,y:y,w:580,h:h,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:lines,x:672,y:y+34,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:36});
      });
    },2);
    H.part(ctx,o,'tablet','tablet',hot=>{
      K.box(ctx,{x:48,y:450,w:305,h:191,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Tablet (fictional)',x:62,y:489,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      [10,5,7].forEach((n,i)=>{H.sign(ctx,70+i*88,508,i,hot||C.tealLt);K.text(ctx,{text:n,x:70+i*88,y:576,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
      (()=>{
        K.text(ctx,{text:'ku-ro '+Math.round(total),x:62,y:622,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'ku-ro = total',x:378,y:642,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      })();
      entries.forEach((r,i)=>{
        H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:r.start,end:(r.end)+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[84+i*88,581],[310,581],[310,610],[254,610]],H.progress({clock:time},r.start,r.end)),
          alpha:F.smooth(F.seg(time,r.start,(r.start)+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,r.end,(r.end)+.2*o.clockScale)))
        })
      }));
        H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,r.end,(r.end)+.3*o.clockScale),[56,590,288,44]));
      });
    },3);
    H.part(ctx,o,'borrowed-values','comparison',hot=>{
      K.text(ctx,{text:'Linear B values',x:386,y:465,color:hot||C.blueLt,size:36,align:'left',weight:500,enter:'direct'});
      [0,1,2].forEach(i=>H.sign(ctx,390+i*75,482,i,hot||C.blueLt));
      (()=>{
        K.path(ctx,{points:[[624,490],[624,534]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});
      [0,1,2].forEach(i=>H.sign(ctx,390+i*75,528,i,hot||C.tealLt));
      K.text(ctx,{text:['Minoan words:','no known match'],x:662,y:488,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:40});
      K.text(ctx,{text:'Schematic signs',x:386,y:597,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      })();
    },4);
    H.part(ctx,o,'reasons','cards',hot=>{
      [['Too little text'],['No bilingual'],['Unknown','language']].forEach((lines,i)=>{
        const y=402+i*78;K.box(ctx,{x:946,y:y,w:286,h:i===2?88:65,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:lines,x:958,y:y+38,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct',leading:37});
      });
      K.text(ctx,{text:'Not deciphered',x:946,y:690,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
    },5);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Schematic map; dates and counts approximate.'],x:48,y:686,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:42}),7):undefined);
  });}K.register('decLinearA',{draw});
})();
