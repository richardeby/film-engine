/* EXPLAIN.worldsEconomies.draw(ctx,V,{blocked=false,p,t,alpha,labels,
   highlight,parts,only,except}). A fictional transport schematic: grain east,
   tools west through Gate Pass, with a longer coastal detour when blocked.
   Not geographic distances, measured volumes, prices or a flow simulation.
   Parts: barrier/{north,south}, resources/{grain,ore}, routes/{grain,tools,
   coast}, gate/{label,status}, title,note. t is a symbolic cargo cue.
   blocked stops the pass-route cues and activates the explicitly shown detour. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const blocked=s.blocked===true;
    H.heading(ctx,s,'Resources, routes and chokepoints','Transport schematic · dots do not measure trade volume');
    H.scope(ctx,s,'barrier','group',()=>{
      for(const [id,ys] of [['north',[198,242]],['south',[460,504]]])H.scope(ctx,s,id,'region',(q,h)=>H.paint(ctx,q,()=>ys.forEach(y=>H.poly(ctx,[[570,y+30],[620,y-35],[670,y+30]],H.color(C.blue,h),C.blueLt))));
    });
    H.scope(ctx,s,'routes','group',()=>{
      H.edge(ctx,s,'grain',[[387,312],[880,312]],{motion:!blocked,color:blocked?C.textDim:C.amber,dash:blocked?[7,8]:[],label:'Grain east',x:780,y:280});
      H.edge(ctx,s,'tools',[[880,394],[387,394]],{motion:!blocked,color:blocked?C.textDim:C.tealLt,dash:blocked?[7,8]:[],label:'Tools west',x:775,y:445});
      H.edge(ctx,s,'coast',[[240,455],[240,568],[1020,568],[1020,455]],{motion:blocked,color:blocked?C.amber:C.textDim,dash:[8,9],label:'Coastal detour',x:620,y:622,width:420,arrow:false});
    });
    H.scope(ctx,s,'resources','group',()=>{
      H.card(ctx,s,'grain',70,260,310,195,'West farms','Grain surplus',C.teal);
      H.card(ctx,s,'ore',900,260,310,195,'East forges','Ore → tools',C.blue);
    });
    H.scope(ctx,s,'gate','node',(q,h)=>{
      H.paint(ctx,q,()=>{ctx.strokeStyle=H.color(blocked?C.coral:C.tealLt,h);ctx.lineWidth=4;ctx.beginPath();ctx.arc(620,354,57,0,F.TAU);ctx.stroke();if(blocked)H.line(ctx,[[587,330],[653,378]],C.coral,9);});
      H.text(ctx,s,'label','Gate Pass',795,185,{color:C.blueLt,width:395});
      H.text(ctx,s,'status',blocked?'Pass blocked':'Pass open',795,231,{color:blocked?C.coral:C.tealLt,width:395});
    });
  });}
  H.register('worldsEconomies',{draw});
})();
