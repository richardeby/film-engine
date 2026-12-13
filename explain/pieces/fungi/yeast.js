/* EXPLAIN.fungiYeast.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight,bud:.6}).
   bud 0..1 sets bud size, not a complete division; t moves CO2 dots.
   Parts: yeast/{wall,nucleus,vacuole,bud}, glucose, fermentation,
   ethanol, carbon-dioxide/bubble-0..2, to-co2, to-ethanol, title, qualification.
   Selected products of alcoholic fermentation: glucose -> 2 ethanol + 2 CO2.
   No recipe, kinetic model, nuclear division, or universal yeast morphology. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,{...o,p:1,mechanism:true},a=>{
    const M=window.EXPLAIN.motion,time=K.number(a.t,{min:0,max:16});
    const bud=K.unit(a.bud,.6),radius=67*bud,bx=330+radius*.4,by=280-radius*.45;
    H.title(ctx,a,'Yeasts and fermentation','Budding yeast example: Saccharomyces cerevisiae');
    H.part(ctx,a,'yeast','cell',b=>{
      H.part(ctx,b,'bud','cell',d=>{
        if(bud>0)H.oval(ctx,d,bx,by,radius,76*bud,H.color(d,'yeast/bud',C.tealDk),C.tealLt);
        if(bud>0)H.call(ctx,d,'label','Bud',bx+radius*.5,by-radius*.5,435,216);
      });
      H.part(ctx,b,'wall','region',d=>H.oval(ctx,d,260,382,109,132,H.color(d,'yeast/wall',C.tealDk),C.tealLt));
      H.part(ctx,b,'nucleus','region',d=>H.oval(ctx,d,226,379,27,32,H.color(d,'yeast/nucleus',C.blue),C.blueLt));
      H.part(ctx,b,'vacuole','region',d=>H.oval(ctx,d,299,417,34,44,H.color(d,'yeast/vacuole',C.navy),C.blueLt));
      H.content(ctx,b,'label','One yeast cell',260,566,{align:'center'});
    });
    H.part(ctx,a,'glucose','card',b=>{
      H.box(ctx,b,591,197,249,86,C.navy,H.color(b,'glucose',C.amber));
      H.content(ctx,b,'label','Glucose',715,251,{align:'center'});
    });
    H.flow(ctx,a,'fermentation',[[715,299],[715,407],[922,407]],'Fermentation',753,462);
    H.part(ctx,a,'ethanol','card',b=>{
      H.box(ctx,b,941,454,259,87,C.navy,H.color(b,'ethanol',C.blueLt));
      H.content(ctx,b,'label','2 ethanol',1070,509,{align:'center'});
    });
    H.part(ctx,a,'carbon-dioxide','group',b=>{
      for(let i=0;i<3;i++)H.part(ctx,b,'bubble-'+i,'mark',d=>{
        H.oval(ctx,d,1002+i*58,342-F.mod(16*.18+i/3,1)*95,10,10,null,H.color(d,'carbon-dioxide',C.amber));
      });
      H.content(ctx,b,'label','2 CO₂',1070,209,{align:'center'});
    });
    H.flow(ctx,a,'to-co2',[[926,403],[1041,326]],null);
    H.flow(ctx,a,'to-ethanol',[[926,410],[968,445]],null);
    M.mover(ctx,time,{start:1.4,end:4,path:[[715,283],[715,407],[922,407]]});
    M.arrival(ctx,F.seg(time,4,4.8),{x:922,y:407,r:18});
    M.mover(ctx,time,{start:4.8,end:6.4,path:[[926,410],[968,445]]});
    M.mover(ctx,time,{start:6.4,end:7,point:[1070,414],label:a.labels?'2 ethanol':null,echoes:0});
    M.arrival(ctx,F.seg(time,7,8.2),[941,454,259,87]);
    // The selected co-product follows the other branch of the same input.
    M.mover(ctx,time,{start:9,end:12,path:[[926,403],[1041,326],[1070,254]],label:a.labels?'2 CO\u2082':null});
    M.arrival(ctx,F.seg(time,12,13.4),[980,235,170,110]);
    H.note(ctx,a,'Per glucose: 2 ethanol + 2 CO₂; energy yield omitted.','Schematic, not to scale. Bud growth only; division omitted.');
  });}K.register('fungiYeast',{draw});
})();
