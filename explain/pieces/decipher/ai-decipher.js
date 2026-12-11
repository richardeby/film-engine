/* EXPLAIN.decAi.draw(ctx,V,{p,t,alpha,labels,highlight})
   Known answers, damaged text, hidden text and an undeciphered script.
   Source: decipher fact ledger D072-D092 [LCB19], [MIT20], [ITH22], [AEN25], [VC24], [CONV26].
   The damaged inscription is invented, not Greek or Latin.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'AI and ancient texts: different tasks');
    H.part(ctx,o,'known-answer','card',hot=>{
      H.box(ctx,48,98,568,224,hot||C.tealLt);
      H.lines(ctx,['Known answer, tested again','Ugaritic and Linear B','67.3% of cognates','(Linear B)'],70,143,hot||C.text,49);
    },0);
    H.part(ctx,o,'damaged-text','card',hot=>{
      H.box(ctx,648,98,584,224,hot||C.blueLt);
      H.lines(ctx,['Known language,','damaged text','Ithaca (Greek): 62% alone','historians 25% to 72%','Aeneas (Latin)'],670,140,hot||C.text,40);
    },1);
    H.part(ctx,o,'hidden-text','card',hot=>{
      H.box(ctx,48,350,568,286,hot||C.tealLt);
      H.lines(ctx,['Known language, hidden text','Vesuvius Challenge:','Greek, AD 79'],70,396,hot||C.text,44);
      H.box(ctx,155,518,320,83,hot||C.tealLt);
      ctx.beginPath();ctx.ellipse(155,559,22,42,0,0,Math.PI*2);ctx.strokeStyle=hot||C.tealLt;ctx.lineWidth=4;ctx.stroke();
      H.line(ctx,[[185,542],[429,542]],hot||C.tealLt,3);H.line(ctx,[[185,574],[429,574]],hot||C.tealLt,3);
    },2);
    H.part(ctx,o,'unknown-script','card',hot=>{
      H.box(ctx,648,350,584,286,hot||C.blueLt);
      H.lines(ctx,['Unknown script','Linear A','No accepted decipherment','(Dec 2026)','Claims reported, not confirmed'],670,398,hot||C.text,48);
    },3);
    H.part(ctx,o,'inscription','example',hot=>{
      H.text(ctx,'Inscription (fictional)',48,687,hot||C.textDim);
      [0,1,2,0,1,2,0,1].forEach((s,i)=>{
        const x=575+i*70;
        if(i>=2&&i<=4){H.line(ctx,[[x,694],[x+30,694]],hot||C.blueLt,2);ctx.save();ctx.globalAlpha*=.4;H.sign(ctx,x,656,s,hot||C.tealLt);ctx.restore();}
        else H.sign(ctx,x,656,s,hot||C.tealLt);
      });
    },4);
  });}H.register('decAi',{draw});
})();
