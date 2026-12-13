/* EXPLAIN.fungiDecomposition.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   External digestion, absorption and soil nutrient cycling; no mass budget.
   Parts: litter, fungus/hypha-*, enzymes, dissolved-food, uptake, soil,
   mineral-return, plant/{roots,trunk,canopy}, litter-return. t drives arrow dots.
   Arrows encode selected material routes, not energy recycling or real rates. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,o,a=>{
    H.title(ctx,a,'Fungi recycle nutrients','Decomposer fungi digest outside, then absorb');
    H.part(ctx,a,'litter','region',b=>{
      H.box(ctx,b,125,236,300,99,H.color(b,'litter',C.tealDk),C.tealLt,20);
      H.oval(ctx,b,424,286,21,49,C.tealDk,C.tealLt);
      H.line(ctx,b,[[145,268],[384,268]],C.teal,5);
      H.line(ctx,b,[[164,300],[380,300]],C.teal,5);
      H.text(ctx,b,'label','Dead organic matter',275,209,{align:'center'});
    });
    H.network(ctx,a,'fungus',274,488,230,75);
    H.linkText(ctx,a,'fungus','Fungal hyphae',275,580,{align:'center'});
    H.flow(ctx,a,'enzymes',[[180,457],[180,360]],'Enzymes',110,412);
    H.part(ctx,a,'dissolved-food','group',b=>{
      for(let i=0;i<4;i++)H.part(ctx,b,'molecule-'+i,'mark',d=>H.oval(ctx,d,420+(i%2)*31,373+Math.floor(i/2)*32,7,7,H.color(d,'dissolved-food',C.amber)));
      H.text(ctx,b,'label','Small molecules',554,362,{align:'center'});
    });
    H.flow(ctx,a,'breakdown',[[405,329],[430,351]],null);
    H.flow(ctx,a,'uptake',[[427,431],[342,473]],'Absorb',505,472);
    H.part(ctx,a,'soil','region',b=>{
      H.box(ctx,b,770,490,412,92,C.indigo,H.color(b,'soil',C.dusk));
      H.content(ctx,b,'label','Soil mineral nutrients',976,546,{align:'center'});
    });
    H.flow(ctx,a,'mineral-return',[[435,535],[731,535]],'Release',588,515);
    H.tree(ctx,a,'plant',980,350,.72);
    H.linkText(ctx,a,'plant','Plant',980,175,{align:'center'});
    H.flow(ctx,a,'root-uptake',[[1105,482],[1105,406],[1043,406]],'Uptake',1156,457);
    H.flow(ctx,a,'litter-return',[[858,212],[550,212],[467,268]],'Litter returns',655,188);
    H.note(ctx,a,'Some nutrients enter fungal biomass; some return to soil.','Selected routes only. Matter cycles; energy dissipates.');
  });}K.register('fungiDecomposition',{draw});
})();
