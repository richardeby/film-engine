/* EXPLAIN.promptingIteration.draw(ctx,V,{p,t,alpha,labels,highlight,stage,...parts}).
   stage=generate|assess|refine pins the active stage; otherwise floor(t/2)%3.
   Sample assessment: insufficient space on the right; refinement: move subject
   left. No measured quality curve or guaranteed improvement. Arrows indicate
   review order, not latency. Parts: generate,assess,refine and three loop edges. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  const stages=['generate','assess','refine'];
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    o.p=1; const time=H.clock(o);
    const stage=H.choice(o.stage,stages,null);
    const rounds=[1.5,7.8];
    const moved=(start,end)=>rounds.reduce((sum,t)=>sum+66*H.ease(time,t+start,t+end),0);
    const assessed=rounds.reduce((sum,t,j)=>sum+(j?66:0)*H.ease(time,t+1.25,t+1.7),0);
    const positions=[moved(5.75,6.25),assessed,moved(3.25,3.95)];
    // All cards, characters and labels are present before the mechanism starts.
    H.heading(ctx,o,'Iterate with a clear target','Generate, assess against your intent, then refine');
    const cards=[['generate','Generate','Try a candidate'],['assess','Assess','Check space'],['refine','Refine','Move left']];
    cards.forEach((a,i)=>{
      const x=60+i*400,local=Object.assign({},o,{highlight:Object.assign({},typeof o.highlight==='object'&&!Array.isArray(o.highlight)?o.highlight:{},{[a[0]]:Math.max(H.hot(o,a[0]),+(stage===a[0]))})});
      H.card(ctx,local,a[0],x,205,360,340,1,a[1],[],q=>{
        H.person(ctx,local,'candidate',x+232-positions[i],440,.85,q);
        if(i===1)H.part(ctx,local,'space-check','region',q,(r,h)=>H.box(ctx,x+295-assessed,290,43+assessed,155,r,F.rgba(C.coral,.1),h?C.amber:C.coral));
        (H.text(ctx,local,'instruction',a[2],x+180,504,q,36,C.text,'center'));
      });
    });
    H.rail(ctx,o,'generate-to-assess',[[429,357],[451,357]]);
    H.rail(ctx,o,'assess-to-refine',[[829,357],[851,357]]);
    H.rail(ctx,o,'refine-to-generate',[[1040,558],[1040,605],[240,605],[240,558]]);
    rounds.forEach((start,i)=>{
      H.carrier(ctx,o,'assess-flow-'+i,[[400,357],[480,357]],time,start,start+1.1);
      H.arrival(ctx,o,'assess-arrival-'+i,[460,205,360,340],time,start+1.1);
      H.carrier(ctx,o,'refine-flow-'+i,[[800,357],[880,357]],time,start+1.9,start+3.1);
      H.arrival(ctx,o,'refine-arrival-'+i,[860,205,360,340],time,start+3.1);
      H.carrier(ctx,o,'return-flow-'+i,[[1040,558],[1040,605],[240,605],[240,558]],time,start+4.1,start+5.6,'Move left');
      H.arrival(ctx,o,'generate-arrival-'+i,[60,205,360,340],time,start+5.6);
    });
    H.note(ctx,o,'Compare one change; keep useful versions and settings.');
  });}
  H.register('promptingIteration',draw);
})();
