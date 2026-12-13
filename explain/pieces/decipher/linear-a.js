/* EXPLAIN.decLinearA.draw(ctx,V,{p,t,alpha,labels,highlight})
   Linear A: finds, approximate counts, borrowed values and unresolved language.
   Source: decipher fact ledger D001-D024 [SC20], [SAL20], [DAV26], [CONV26].
   Invented tablet; schematic signs and map, not reproductions.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Three entries feed the same accumulator; the context stays stationary.
    const entries=[{start:1.2,end:4.1,n:10},{start:5.1,end:8,n:5},{start:9,end:12.2,n:7}];
    const total=entries.reduce((sum,r)=>sum+r.n*H.progress(o,r.end,r.end+.9),0);
    H.title(ctx,o,'Linear A: not deciphered');
    H.part(ctx,o,'find-map','map',hot=>{
      H.text(ctx,'Most Linear A finds',48,115,hot||C.tealLt);
      H.line(ctx,[[52,155],[112,142],[172,151],[224,147],[294,158],[312,172],[251,182],[177,177],[120,181],[63,169],[52,155]],hot||C.tealLt,4);
      H.text(ctx,'Crete',340,176,hot||C.tealLt);
      H.lines(ctx,['Aegean islands','Mainland Greece (sporadic)','Western Anatolia (sporadic)','Levant (sporadic)'],48,222,hot||C.text,39);
    },0);
    H.part(ctx,o,'date','timeline',hot=>{
      H.line(ctx,[[48,377],[584,377]],hot||C.blueLt,5);
      H.text(ctx,'c. 1800-1450 BCE',48,420,hot||C.blueLt);
    },1);
    H.part(ctx,o,'counts','tiles',hot=>{
      [[90,79,['About 1,400 documents','(counts vary)']],[176,44,['About 7,500 characters']],[227,79,['~180 simple signs,','~164 complex, ~30 fractions']],[313,75,['Linear B: about 6,000','documents']]].forEach(([y,h,lines])=>{
        H.box(ctx,650,y,580,h,hot||C.blueLt);H.lines(ctx,lines,672,y+34,hot||C.text,36);
      });
    },2);
    H.part(ctx,o,'tablet','tablet',hot=>{
      H.box(ctx,48,450,305,191,hot||C.tealLt);
      H.text(ctx,'Tablet (fictional)',62,489,hot||C.tealLt);
      [10,5,7].forEach((n,i)=>{H.sign(ctx,70+i*88,508,i,hot||C.tealLt);H.text(ctx,n,70+i*88,576,hot||C.text);});
      H.reveal(ctx,o,0.72,0.72,()=>{
        H.text(ctx,'ku-ro '+Math.round(total),62,622,hot||C.amber);
      H.text(ctx,'ku-ro = total',378,642,hot||C.amber);
      });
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
      H.text(ctx,'Linear B values',386,465,hot||C.blueLt);
      [0,1,2].forEach(i=>H.sign(ctx,390+i*75,482,i,hot||C.blueLt));
      H.reveal(ctx,o,0.4,0.44,()=>{
        H.arrow(ctx,[[624,490],[624,534]],hot||C.amber);
      [0,1,2].forEach(i=>H.sign(ctx,390+i*75,528,i,hot||C.tealLt));
      H.lines(ctx,['Minoan words:','no known match'],662,488,hot||C.text,40);
      H.text(ctx,'Schematic signs',386,597,hot||C.textDim);
      });
    },4);
    H.part(ctx,o,'reasons','cards',hot=>{
      [['Too little text'],['No bilingual'],['Unknown','language']].forEach((lines,i)=>{
        const y=402+i*78;H.box(ctx,946,y,286,i===2?88:65,hot||C.blueLt);H.lines(ctx,lines,958,y+38,hot||C.amber,37);
      });
      H.text(ctx,'Not deciphered',946,690,hot||C.amber);
    },5);
    H.note(ctx,o,['Schematic map; dates and counts approximate.']);
  });}H.register('decLinearA',{draw});
})();
