/* EXPLAIN.modelsFirstPrinciples.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight,split:1,parts,only,except}). split 0..1 separates lamp functions.
   Parts: problem, components/{light,power,support}, links, proposal, check,
   title/subtitle/limitation. Schematic design example, not a complete lamp plan.
   Numeric split is clamped; omitted=1. t animates reading cues on links. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,H=EXPLAIN.modelsKit,C=FLAT.C;
  H.register('modelsFirstPrinciples',(ctx,s)=>{
    const time=s.p*16,M=EXPLAIN.motion;
    s={...s,p:1,t:0};
    const u=K.unit(s.split),xs=[FLAT.lerp(130,70,u),470,FLAT.lerp(810,870,u)];
    H.heading(ctx,s,'First principles','Break a problem into needs and constraints.');
    H.card(ctx,s,'problem',425,146,430,82,'Light a desk');
    H.group(ctx,'links','group',()=>xs.forEach((x,i)=>H.arrow(ctx,s,'to-'+['light','power','support'][i],[[640,232],[x+170,292]],{i:1,n:3})));
    H.group(ctx,'components','group',()=>{
      [['light','Light source'],['power','Power supply'],['support','Stable support']].forEach((r,i)=>
        H.card(ctx,s,r[0],xs[i],300+i*6*(1-u),340,110,r[1],{color:[C.tealDk,C.indigo,C.dusk][i],fill:FLAT.smooth(FLAT.seg(time,3+i*2.7,3.6+i*2.7)),i:1,n:3}));
    });
    (H.arrow(ctx,s,'recombine',[[640,428],[640,475]],{i:2,n:3}));
    (H.card(ctx,s,'proposal',250,490,520,92,'Combine into a new design',{fill:FLAT.smooth(FLAT.seg(time,11.2,12)),i:2,n:3}));
    (s.labels !== false && H.card(ctx,s,'check',840,490,340,92,'Check glare!',{color:C.indigo,fill:FLAT.smooth(FLAT.seg(time,14.1,14.8)),i:2,n:3}));
    H.note(ctx,s,'Heuristic, not a law. This decomposition is incomplete.\nA missed constraint, such as glare, can defeat the design.');
    // Three needs are tested in turn on the existing branching arrows.
    xs.forEach((x,i)=>{
      const start=1.2+i*2.7,end=3+i*2.7;
      M.mover(ctx,time,{start,end,path:[[640,232],[x+170,292]]});
      M.arrival(ctx,FLAT.seg(time,end,end+.5),[x,300+i*6*(1-u),340,110]);
    });
    M.mover(ctx,time,{start:9.2,end:11.2,path:[[640,428],[640,475]]});
    M.arrival(ctx,FLAT.seg(time,11.2,11.7),[250,490,520,92]);
    if(s.labels!==false){
      M.mover(ctx,time,{start:12.4,end:14.1,path:[[784,536],[826,536]]});
      M.arrival(ctx,FLAT.seg(time,14.1,14.6),[840,490,340,92]);
    }
    return {split:u};
  });
})();
