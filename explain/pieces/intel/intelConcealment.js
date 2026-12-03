/* EXPLAIN.intelConcealment.draw(ctx,V,{p,t,labels,highlight,title,objectLabel})
   highlight: panel 0..2; objectLabel: short exhibit caption. Not a construction plan. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelConcealment',(ctx,o)=>H.exhibit(ctx,o,'Concealment device: a hidden interior',
    [[o.objectLabel||'Ordinary exterior'],['Cutaway view'],['Museum display']],i=>{
      if(i===2){H.box(ctx,-140,-120,280,222,C.navy,C.blueLt);H.line(ctx,[[-118,-100],[-118,76]],C.dusk,4);}
      H.box(ctx,-105,-29,210,58,C.tealDk,C.tealLt);
      H.line(ctx,[[62,-27],[62,27]],C.tealLt,3);
      H.line(ctx,[[-74,-21],[-20,-21]],C.blueLt,3);
      if(i>0){H.box(ctx,-78,-17,115,34,C.ink);H.box(ctx,-54,-10,67,20,C.amber);}
      if(i===1) H.call(ctx,o,'Hidden space',-20,10,-126,81,1);
    },'Generic pen-like exhibit; enlarged cutaway, no dimensions or mechanism.'));
})();
