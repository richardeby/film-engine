/* EXPLAIN.decAi.draw(ctx,V,{p,t,alpha,labels,highlight})
   Known answers, damaged text, hidden text and an undeciphered script.
   Source: decipher fact ledger D072-D092 [LCB19], [MIT20], [ITH22], [AEN25], [VC24], [CONV26].
   The damaged inscription is invented, not Greek or Latin.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  const signX=i=>566+i*78,signY=658,signScale=1.5;
  // Three passes over the same known context, never over an inferred sign.
  // Each pass pauses at both readable boundaries before returning its guess.
  function position(time,start,gap){
    const u=time-start,left=signX(1)+21,right=signX(5)+21,x=signX(gap)+21;
    const legs=[
      [0,.55,[[signX(0)+21,640],[left,640]]],
      [.55,.85,[[left,640],[left,640]]],
      [.85,1.9,[[left,640],[left,625],[right,625],[right,640]]],
      [1.9,2.2,[[right,640],[right,625]]],
      [2.2,3.05,[[right,625],[x,625]]],
      [3.05,3.45,[[x,625],[x,679]]]
    ];
    const leg=legs.find(([,end])=>u<end)||legs.at(-1);
    return EX.motion.moverPoint(leg[2],F.smooth(F.seg(u,leg[0],leg[1])));
  }
  function restoration(ctx,o,start,gap,hot){
    const u=o.clock-start,arrival=start+3.45;
    H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,start+.55,(start+.55)+.3*o.clockScale),[signX(1)-6,652,54,54],{color:hot||C.amberCore}));
    H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,start+1.9,(start+1.9)+.3*o.clockScale),[signX(5)-6,652,54,54],{color:hot||C.amberCore}));
    H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,arrival,(arrival)+.3*o.clockScale),[signX(gap)-6,652,54,54],{color:hot||C.amberCore}));
    if(u<0||u>=3.65)return;
    H.overlay(ctx,o,()=>{
      ctx.save();ctx.font=F.font(36,600);
      const pillWidth=ctx.measureText('tentative').width+24;
      ctx.restore();
      EX.motion.mover(ctx,o.clock,{
        start,end:Math.min(start+3.65,arrival+.2*o.clockScale),trail:.25*o.clockScale,
        color:hot||C.amber,outline:hot||C.amberCore,
        sample:time=>{
          const local=time-start;
          const pill=F.smooth(F.seg(local,1.9,2.2))*(1-F.smooth(F.seg(local,3.05,3.45)));
          return {
            point:position(time,start,gap),label:pill>0?'tentative':null,
            alpha:F.smooth(F.seg(local,0,.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,arrival,arrival+.2*o.clockScale))),
            width:28+(pillWidth-28)*pill,height:28+18*pill,textAlpha:pill
          };
        }
      });
    });
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Readable neighbours supply a tentative restoration, one missing sign
    // per pass. The research scores and the unknown-script limit never move.
    H.title(ctx,o,'AI and ancient texts: different tasks');
    H.part(ctx,o,'known-answer','card',hot=>{
      H.box(ctx,48,98,568,224,hot||C.tealLt);
      H.lines(ctx,['Known answer, tested again','Ugaritic and Linear B'],70,143,hot||C.text,49);
      H.reveal(ctx,o,.22,.22,()=>H.lines(ctx,['67.3% of cognates','(Linear B)'],70,241,hot||C.text,49));
    },0);
    H.part(ctx,o,'damaged-text','card',hot=>{
      H.box(ctx,648,98,584,224,hot||C.blueLt);
      H.lines(ctx,['Known language,','damaged text'],670,140,hot||C.text,40);
      H.reveal(ctx,o,.41,.41,()=>H.lines(ctx,['Ithaca (Greek): 62% alone','historians 25% to 72%','Aeneas (Latin)'],670,220,hot||C.text,40));
    },1);
    H.part(ctx,o,'hidden-text','card',hot=>{
      H.box(ctx,48,350,568,242,hot||C.tealLt);
      H.lines(ctx,['Known language, hidden text','Vesuvius Challenge:','Greek, AD 79'],70,396,hot||C.text,44);
      H.box(ctx,155,518,320,54,hot||C.tealLt);
      ctx.beginPath();ctx.ellipse(155,545,22,27,0,0,Math.PI*2);ctx.strokeStyle=hot||C.tealLt;ctx.lineWidth=4;ctx.stroke();
      H.line(ctx,[[185,533],[429,533]],hot||C.tealLt,3);H.line(ctx,[[185,557],[429,557]],hot||C.tealLt,3);
    },2);
    H.part(ctx,o,'unknown-script','card',hot=>{
      H.box(ctx,648,350,584,242,hot||C.blueLt);
      H.lines(ctx,['Unknown script','Linear A','No accepted decipherment','(Dec 2026)'],670,398,hot||C.text,48);
      H.reveal(ctx,o,.95,.95,()=>H.text(ctx,'Claims reported, not confirmed',670,574,hot||C.text));
    },3);
    H.part(ctx,o,'inscription','example',hot=>{
      H.text(ctx,'Inscription (fictional)',48,654,hot||C.textDim);
      H.text(ctx,'tentative',48,704,hot||C.amber);
      [0,1,2,0,1,2,0,1].forEach((s,i)=>{
        const x=signX(i);
        if(i>=2&&i<=4){
          const start=1.2+(i-2)*4.4,grow=H.progress(o,start+3.45,start+4.1);
          // Empty gap markers are present from frame zero. The arrived guess
          // grows across the gap, retaining a dashed amber uncertainty style.
          H.line(ctx,[[x,706],[x+42,706]],hot||C.blueLt,2);
          if(grow>0){
            ctx.save();ctx.beginPath();ctx.rect(x-3,signY-3,48*grow,48);ctx.clip();
            ctx.translate(x,signY);ctx.scale(signScale,signScale);ctx.setLineDash([4,4]);
            H.sign(ctx,0,0,s,hot||C.amber);ctx.restore();
          }
          restoration(ctx,o,start,i,hot);
        }
        else {ctx.save();ctx.translate(x,signY);ctx.scale(signScale,signScale);
          H.sign(ctx,0,0,s,hot||C.tealLt);ctx.restore();}
      });
    },4);
  });}H.register('decAi',{draw});
})();
