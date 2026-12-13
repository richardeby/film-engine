/* EXPLAIN.fungiWarning.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   A safety warning, never an identification plate or comparison key.
   Parts: warning-symbol, example/{cap,gills,stipe,ring,volva}, message,
   expert, title, qualification. t gently pulses the warning outline.
   labels:false retains the depicted warning card; title, side note and
   qualifications hide. Colours are NOT identifying. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,o,a=>{
    H.title(ctx,a,'Deadly lookalikes exist','Death cap: Amanita phalloides can be fatal');
    H.part(ctx,a,'warning-symbol','mark',b=>{
      const pulse=1+Math.sin(b.t*2)*.025;
      H.paint(ctx,b,()=>{
        ctx.save();try{ctx.translate(275,231);ctx.scale(pulse,pulse);ctx.beginPath();F.line(ctx,[[-49,31],[0,-52],[49,31],[-49,31]]);ctx.fillStyle=C.coral;ctx.fill();
          F.text(ctx,'!',0,18,{size:55,align:'center',color:C.ink});
        }finally{ctx.restore();}
      });
    });
    H.mushroom(ctx,a,'example',275,385,.63,{ring:true,volva:true});
    H.part(ctx,a,'message','card',b=>{
      H.box(ctx,b,512,182,705,286,C.ink,H.color(b,'message',C.coral),22);
      H.content(ctx,b,'never','NEVER EAT',550,252,{size:50,color:C.coral});
      H.content(ctx,b,'wild','a wild mushroom',550,313,{size:44});
      H.content(ctx,b,'pictures','identified from pictures.',550,375,{size:44});
      H.content(ctx,b,'apps','Photos and apps are not enough.',550,435);
    });
    H.part(ctx,a,'expert','label',b=>{
      H.text(ctx,b,'line-1','Identification needs an expert',540,531);
      H.text(ctx,b,'line-2','examining the specimen in person.',540,579);
    });
    H.note(ctx,a,'Illustration only: shape and colour cannot prove safety.','No edible comparison or identification checklist is provided.');
  });}K.register('fungiWarning',{draw});
})();
