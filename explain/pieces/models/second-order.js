/* EXPLAIN.modelsSecondOrder.draw(ctx,V,{p,t,labels,alpha,highlight,
   depth:2,parts,only,except}). depth 1|2. Hypothetical bus-lane chain.
   Parts: decision, first/{speed,space}, later/{riders,cars,queues,routes},
   edge-speed, edge-space, edge-riders, edge-cars, edge-queues, edge-routes.
   Arrows suggest possible mechanisms; lengths/markers encode no probability. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  H.register('modelsSecondOrder',(ctx,s)=>{
    const depth=s.depth===undefined?2:s.depth;
    if(depth!==1&&depth!==2)return H.error(ctx,s,'depth: 1 or 2');
    H.heading(ctx,s,'Second-order effects','Ask: what might happen after the first change?');
    H.card(ctx,s,'decision',55,305,285,118,'Add a\nbus lane');
    H.group(ctx,'first','group',()=>{
      H.card(ctx,s,'speed',440,195,300,100,'Buses may\nmove faster',{i:1,n:3});
      H.card(ctx,s,'space',440,430,300,100,'Less space\nfor cars',{color:C.indigo,i:1,n:3});
    });
    H.arrow(ctx,s,'edge-speed',[[340,340],[425,245]],{i:1,n:3});
    H.arrow(ctx,s,'edge-space',[[340,390],[425,480]],{i:1,n:3});
    if(depth===2){
      H.group(ctx,'later','group',()=>{
        [['riders',150,'More riders?'],['cars',260,'Less car use?'],['queues',400,'Longer queues?'],['routes',510,'New routes?']].forEach(r=>
          H.card(ctx,s,r[0],875,r[1],350,80,r[2],{color:C.dusk,i:2,n:3}));
      });
      [['riders',245,190],['cars',245,300],['queues',480,440],['routes',480,550]].forEach(r=>
        H.arrow(ctx,s,'edge-'+r[0],[[740,r[1]],[860,r[2]]],{i:2,n:3,dash:[7,6]}));
    }
    H.note(ctx,s,'Heuristic: possible effects, not a forecast or full model.\nFeedback, local conditions and other causes can change them.');
    return {depth};
  });
})();
