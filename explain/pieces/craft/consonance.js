/* EXPLAIN.craftConsonance.draw(ctx,V,{p,t,alpha,labels,highlight})
   Why some note pairs sound smooth, as a comparison: A (440 Hz) with E at an
   exact 3:2 (660 Hz) versus A with A#4 (466.16 Hz), on one 17-cycle time axis.
   One playhead crosses both copies; each moment the pair is back in step
   lights amber. The fifth lines up every 2 cycles of A; the semitone drifts
   out and only lines up again after about 16.8 cycles (beating).
   Pure sine pictures, not recordings. Source: craft ledger C010-C020. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const A=440,CYCLES=17,X0=80,X1=1216,PX=(X1-X0)/CYCLES;
  const pairs=[
    {id:'fifth',hz:660,name:'A 440 Hz + E 660 Hz: perfect fifth, 3:2'},
    {id:'semitone',hz:466.1638,name:'A 440 Hz + A# 466 Hz: semitone'}];
  // Moments (in cycles of A) when the pair is back in step after the start.
  const steps=pair=>pair.hz===660?[2,4,6,8,10,12,14,16]:[A/(pair.hz-A)];
  const inStep=(pair,cycles)=>steps(pair).filter(c=>c<=cycles+1e-9).length;
  const wave=(ctx,ratio,y,amp,color,width)=>{const pts=[];
    for(let x=X0;x<=X1;x+=2){const c=(x-X0)/PX;pts.push([x,y-amp*Math.sin(F.TAU*c*ratio)]);}
    K.path(ctx,{points:pts,stroke:color,width,isolate:true});};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Two notes, one clock');
    if(o.labels)H.part(ctx,o,'schematic','label',hot=>H.text(ctx,'Pure sine pictures, 39 ms',1216,124,{color:hot||C.textDim,align:'right'}));
    H.part(ctx,o,'setting','label',hot=>H.text(ctx,'Only the second note differs',64,124,{color:hot||C.text}));
    let cursor=0;
    M.comparison(ctx,o.clock,{steps:CYCLES,setting:{label:'Second note',values:[0,1]},
      sample:(step,i)=>inStep(pairs[i],step),
      drawCopy(c,s){
        const pair=pairs[s.index],top=s.index?398:150,rowA=top+80,rowB=top+132,sum=top+196,now=s.year;cursor=now;
        H.part(c,o,pair.id,'copy',hot=>{
          H.part(c,o,'name','label',h=>H.text(c,pair.name,64,top+36,{color:h||hot||C.text}));
          H.part(c,o,'waves','wave',h=>{
            // Each note on its own row, so the reader can see where both start a cycle together.
            wave(c,1,rowA,19,h||hot||C.teal,6);wave(c,pair.hz/A,rowB,19,h||hot||C.blueLt,6);
          });
          // The combined wave: steady pattern for the fifth, a swell and fade (beats) for the semitone.
          H.part(c,o,'sum','wave',h=>{const pts=[];
            for(let x=X0;x<=X1;x+=2){const q=(x-X0)/PX;pts.push([x,sum-15*(Math.sin(F.TAU*q)+Math.sin(F.TAU*q*pair.hz/A))]);}
            K.path(c,{points:pts,stroke:h||hot||C.textDim,width:5,isolate:true});
          });
          H.part(c,o,'marks','mark',h=>{for(const m of [0,...steps(pair)]){
            const x=X0+m*PX,lit=m===0||m<=now+1e-9;
            K.path(c,{points:[[x,rowA-28],[x,sum+32]],stroke:h||hot||(lit&&m>0?C.amber:C.tealDk),width:lit&&m>0?8:3,isolate:true});
          }});
          H.part(c,o,'playhead','mark',h=>{const x=X0+now*PX;K.path(c,{points:[[x,rowA-28],[x,sum+32]],stroke:h||hot||C.text,width:3,isolate:true});});
          H.part(c,o,'count','label',h=>H.text(c,'Back in step: '+inStep(pair,now),1216,top+36,{align:'right',color:h||hot||(inStep(pair,now)?C.amber:C.textDim)}));
        },s.index);
      },
      drawGap(c,s){
        const done=s.phase==='hold';
        H.part(c,o,'gap','label',hot=>H.text(c,done?'In step 8 times vs once: the semitone drifts (beats)':'Cycles of A: '+Math.floor(s.year+1e-9)+' of 17',64,694,{color:hot||(done?C.amber:C.textDim)}));
      }});
  });}
  K.register('craftConsonance',{draw});
})();
