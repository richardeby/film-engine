/* EXPLAIN.promptingIteration.draw(ctx,V,{p,t,alpha,labels,highlight,stage,...parts}).
   stage=generate|assess|refine pins the active stage; otherwise floor(t/2)%3.
   Sample assessment: insufficient space on the right; refinement: move subject
   left. No measured quality curve or guaranteed improvement. Arrows indicate
   review order, not latency. Parts: generate,assess,refine and three loop edges. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  const stages=['generate','assess','refine'];
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    const stage=H.choice(o.stage,stages,stages[F.mod(Math.floor(o.t/2),3)]);
    H.heading(ctx,o,'Iterate with a clear target','Generate, assess against your intent, then refine');
    const cards=[['generate','Generate','Try a candidate'],['assess','Assess','Check space'],['refine','Refine','Move left']];
    cards.forEach((a,i)=>{
      const x=60+i*400,local=Object.assign({},o,{highlight:Object.assign({},typeof o.highlight==='object'&&!Array.isArray(o.highlight)?o.highlight:{},{[a[0]]:Math.max(H.hot(o,a[0]),+(stage===a[0]))})});
      H.card(ctx,local,a[0],x,205,360,340,F.stagger(o.p,i,3,.45),a[1],[],q=>{
        H.person(ctx,local,'candidate',x+(i===2?100:232),440,.85,q);
        if(i===1)H.part(ctx,local,'space-check','region',q,(r,h)=>H.box(ctx,x+295,290,43,155,r,F.rgba(C.coral,.1),h?C.amber:C.coral));
        (H.text(ctx,local,'instruction',a[2],x+180,504,q,36,C.text,'center'));
      });
    });
    H.edge(ctx,o,'generate-to-assess',[[429,357],[451,357]],o.p);
    H.edge(ctx,o,'assess-to-refine',[[829,357],[851,357]],o.p);
    H.edge(ctx,o,'refine-to-generate',[[1040,558],[1040,605],[240,605],[240,558]],o.p,C.tealLt);
    H.note(ctx,o,'Compare one change; keep useful versions and settings.');
  });}
  H.register('promptingIteration',draw);
})();
