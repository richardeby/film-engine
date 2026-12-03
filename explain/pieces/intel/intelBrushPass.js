/* EXPLAIN.intelBrushPass.draw(ctx,V,{p,t,labels,highlight,title})
   highlight: panel 0..2. Three symbolic museum tableaux, not movement coaching. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelBrushPass',(ctx,o)=>H.exhibit(ctx,o,'Brush pass: a brief direct transfer',
    [['Before'],['Brief contact'],['After']],i=>{
      const gap=i===1?47:100, bob=2*Math.sin(o.t*1.3);
      H.icon(ctx,'person',-gap,-15+bob,105,C.tealLt,o.t);
      H.icon(ctx,'person',gap,-15-bob,105,C.blueLt,o.t);
      const px=i===0?-gap+34:i===1?0:gap-34;
      H.box(ctx,px-15,12,30,20,C.amber,C.amberCore);
      if(i===1) {H.line(ctx,[[-gap+24,0],[0,22],[gap-24,0]],C.tealLt,8);H.call(ctx,o,'Transfer',0,22,-75,83,1);}
    },'Historical schematic: a direct transfer during brief personal contact.'));
})();
