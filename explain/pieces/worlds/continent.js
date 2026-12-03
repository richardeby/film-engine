/* EXPLAIN.worldsContinent.draw(ctx,V,{seed=731,p=1,t=0,alpha=1,labels=true,
   highlight,parts,only,except}). model({seed}) returns coast, mountains,
   rivers with heights, and elevation(point). Deterministic periodic value
   noise creates the invented coastline. Rivers descend a synthetic radial
   dome to exact polygon shoreline endpoints; no erosion or real map data.
   Parts: ocean, land/{coast,mountains/peak-1..6,rivers/west|east|south},
   legend, title, note. t moves symbolic downstream reading dots. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,P=E.parts,F=window.FLAT,C=F.C;
  const model=(o={})=>H.terrain(o&&o.seed);
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const m=model(s);
    H.heading(ctx,s,'Build an invented continent','Seeded coastline · schematic highlands and drainage');
    H.scope(ctx,s,'ocean','region',(q,h)=>H.paint(ctx,q,()=>H.box(ctx,68,161,734,477,C.blue,h)));
    H.scope(ctx,s,'land','region',(q,h)=>{
      P.outline(ctx,m.coast);H.paint(ctx,q,()=>H.poly(ctx,m.coast,H.color(C.tealDk,h)));
      H.scope(ctx,s,'coast','edge',(a,b)=>H.paint(ctx,a,()=>H.line(ctx,m.coast.concat([m.coast[0]]),H.color(C.tealLt,b),3,a)));
      H.scope(ctx,s,'mountains','group',()=>m.mountains.forEach((peak,i)=>H.scope(ctx,s,peak.id,'mark',(a,b)=>H.paint(ctx,a,()=>{
        const [x,y]=peak.point;H.poly(ctx,[[x-20,y+20],[x,y-25],[x+20,y+20]],H.color(C.blue,b),C.blueLt);
      }),i,6)));
      H.scope(ctx,s,'rivers','group',()=>m.rivers.forEach((r,i)=>H.edge(ctx,s,r.id,r.points,{arrow:false,color:C.blueLt,phase:i*.27})));
    });
    H.scope(ctx,s,'legend','legend',()=>{
      H.annotation(ctx,s,'seed','Seed '+m.seed,850,222,{color:C.amber});
      H.text(ctx,s,'coast','Coastline',850,298,{color:C.tealLt});
      H.text(ctx,s,'highlands','Highlands',850,374,{color:C.blueLt});
      H.text(ctx,s,'rivers','Rivers → sea',850,450,{width:365});
      H.text(ctx,s,'north','North ↑',850,542,{color:C.textDim});
      H.annotation(ctx,s,'scale','Not to scale',850,590,{color:C.textDim});
    });
  });}
  H.register('worldsContinent',{draw,model});
})();
