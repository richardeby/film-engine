/* EXPLAIN.intelMicrodot.draw(ctx,V,{p,t,labels,highlight,title})
   highlight: panel 0..2; t breathes the magnifier rim. Reduction is symbolic. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelMicrodot',(ctx,o)=>H.exhibit(ctx,o,'Microdot: a photograph made very small',
    [['Document'],['Tiny photograph'],['Enlarged to read']],i=>{
      if(i===0) H.icon(ctx,'document',0,-12,165,C.tealLt);
      if(i===1){
        H.circle(ctx,0,-10,7,C.amber);
        H.call(ctx,o,'Not to scale',0,-10,-126,80,1,'right',C.amber);
      }
      if(i===2){
        H.circle(ctx,0,-15,92,C.navy);ctx.strokeStyle=C.blueLt;ctx.lineWidth=5;
        ctx.beginPath();ctx.arc(0,-15,92+Math.sin(o.t)*1.5,0,F.TAU);window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
        H.line(ctx,[[67,50],[108,90]],C.blueLt,12);H.icon(ctx,'document',0,-15,132,C.tealLt);
      }
    },'Photographic miniaturization hides size, not meaning; it is not encryption.'));
})();
