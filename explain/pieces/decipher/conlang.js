/* EXPLAIN.decConlang.draw(ctx,V,{p,t,alpha,labels,highlight})
   Four building blocks, invented Velan and the clues decipherers recover.
   Source: decipher fact ledger D113-D139 [LCK], [UCL], [KLI], [TED19], [HOL22], [FIM16], [CAM], [DAV26].
   Velan, its letter shapes, rule and words are fictional teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Create a language');
    H.part(ctx,o,'sounds','block',hot=>{
      H.box(ctx,48,98,280,150,hot||C.tealLt);H.text(ctx,'Sounds',64,141,hot||C.tealLt);H.text(ctx,'t, r, n, a, i, o',64,208,hot||C.text);
      H.text(ctx,'Velan (fictional)',48,287,hot||C.tealLt);
    },0);
    H.part(ctx,o,'writing','block',hot=>{
      H.box(ctx,344,98,280,150,hot||C.tealLt);H.text(ctx,'Writing',360,141,hot||C.tealLt);[0,1,2].forEach(i=>H.sign(ctx,374+i*78,179,i,hot||C.text));
    },1);
    H.part(ctx,o,'grammar','block',hot=>{
      H.box(ctx,640,98,280,150,hot||C.tealLt);H.text(ctx,'Grammar',656,141,hot||C.tealLt);H.lines(ctx,['-o one,','-i many'],656,187,hot||C.text);
    },2);
    H.part(ctx,o,'words','block',hot=>{
      H.box(ctx,936,98,296,150,hot||C.tealLt);H.text(ctx,'Words',952,141,hot||C.tealLt);H.lines(ctx,['taro "stone"','tari "stones"'],952,187,hot||C.text);
    },3);
    H.part(ctx,o,'language-examples','cards',hot=>{
      H.text(ctx,'A priori (Solresol)',48,327,hot||C.blueLt);H.text(ctx,'A posteriori (Esperanto)',1232,327,hot||C.blueLt,36,'right');
      H.line(ctx,[[48,354],[1232,354]],hot||C.blueLt,4);H.dot(ctx,48,354,5,hot||C.amber);H.dot(ctx,1232,354,5,hot||C.amber);
      [['Klingon, Marc Okrand','dictionary 1985'],['Dothraki, David J. Peterson','2009'],['Esperanto, L. L. Zamenhof','1887'],['Elvish (Quenya, Sindarin)','J. R. R. Tolkien']].forEach((lines,i)=>{
        const x=48+(i%2)*600,y=374+Math.floor(i/2)*91;H.box(ctx,x,y,584,83,hot||C.blueLt);H.lines(ctx,lines,x+12,y+34,hot||C.text,38);
      });
    },4);
    H.part(ctx,o,'decipherment-mirror','comparison',hot=>{
      [['Sounds','Linear B values'],['Writing','87 signs =','syllabary'],['Grammar',"Kober's triplets"],['Words','ku-ro = total']].forEach((lines,i)=>{
        const x=48+i*296;H.arrow(ctx,[[x+140,560],[x+140,580]],hot||C.amber);H.lines(ctx,lines,x+12,619,hot||C.text,38);
      });
    },5);
  });}H.register('decConlang',{draw});
})();
