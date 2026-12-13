/* EXPLAIN.fungiAnatomy.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight,
   ring:true,volva:true}). Gilled mushroom; optional veil remnants.
   Parts: mushroom/{cap,gills,stipe,ring,volva}, each owning its label.
   t animates an attention mark only. No identifying or edibility criteria. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,o,a=>{
    H.title(ctx,a,'Mushroom anatomy','One gilled form; structures vary among fungi');
    H.mushroom(ctx,a,'mushroom',640,294,1.18,{ring:a.ring!==false,volva:a.volva!==false,calls:true});
    H.part(ctx,a,'attention','mark',b=>H.oval(ctx,b,640,592,90+Math.sin(b.t*1.5)*3,6,F.rgba(C.blue,.28)));
    H.note(ctx,a,'Ring and volva occur in some mushrooms, not all.','Anatomy only. These features do not establish edibility.');
  });}K.register('fungiAnatomy',{draw});
})();
