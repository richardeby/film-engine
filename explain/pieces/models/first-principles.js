/* EXPLAIN.modelsFirstPrinciples.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight,split:1,parts,only,except}). split 0..1 separates lamp functions.
   Parts: problem, components/{light,power,support}, links, proposal, check,
   title/subtitle/limitation. Schematic design example, not a complete lamp plan.
   Numeric split is clamped; omitted=1. t animates reading cues on links. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,H=EXPLAIN.modelsKit,C=FLAT.C;
  H.register('modelsFirstPrinciples',(ctx,s)=>{
    const u=K.unit(s.split),xs=[FLAT.lerp(130,70,u),470,FLAT.lerp(810,870,u)];
    H.heading(ctx,s,'First principles','Break a problem into needs and constraints.');
    H.card(ctx,s,'problem',425,146,430,82,'Light a desk');
    H.group(ctx,'links','group',()=>xs.forEach((x,i)=>H.arrow(ctx,s,'to-'+['light','power','support'][i],[[640,232],[x+170,292]],{i:1,n:3})));
    H.group(ctx,'components','group',()=>{
      [['light','Light source'],['power','Power supply'],['support','Stable support']].forEach((r,i)=>
        H.card(ctx,s,r[0],xs[i],300+i*6*(1-u),340,110,r[1],{color:[C.tealDk,C.indigo,C.dusk][i],i:1,n:3}));
    });
    (H.arrow(ctx,s,'recombine',[[640,428],[640,475]],{i:2,n:3}));
    (H.card(ctx,s,'proposal',250,490,520,92,'Combine into a new design',{i:2,n:3}));
    (s.labels !== false && H.card(ctx,s,'check',840,490,340,92,'Check glare!',{color:C.indigo,i:2,n:3}));
    H.note(ctx,s,'Heuristic, not a law. This decomposition is incomplete.\nA missed constraint, such as glare, can defeat the design.');
    return {split:u};
  });
})();
