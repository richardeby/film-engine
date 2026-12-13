/* EXPLAIN.research2ForkingPaths.draw(ctx,V,{p,t,labels,highlight,alpha,
   mode:'selective'|'transparent',parts,only,except}). A two-by-two choice tree
   with FOUR invented p-values, not independent tests or simulated frequencies.
   Parts: data, outcome-a/b, analysis-a1/a2/b1/b2, report, edge-*.
   Selective reporting highlights p=.03; transparent labels exploration. */
(function(){
  'use strict';const H=EXPLAIN.research2Kit,C=FLAT.C;
  const leaves=[['a1',.18],['a2',.03],['b1',.21],['b2',.11]];
  H.register('research2ForkingPaths',(ctx,S)=>{
    S=H.mechanism(S);
    S.arrivals=Object.fromEntries(leaves.map(([id],i)=>['analysis-'+id,2.8+i*2.6]));
    S.arrivals.report=14.4;
    const selective=S.mode!=='transparent';
    H.title(ctx,S,'P-hacking and the garden of forking paths','Choices guided by results can distort inference');
    H.card(ctx,S,'data',52,302,240,110,'Same data',{i:0,n:6});
    H.edge(ctx,S,'edge-outcome-a',[[306,344],[364,344],[364,229],[414,229]],{i:1,n:6});
    H.edge(ctx,S,'edge-outcome-b',[[306,370],[364,370],[364,477],[414,477]],{i:1,n:6});
    H.card(ctx,S,'outcome-a',432,181,310,96,'Outcome A',{i:1,n:6,fill:C.indigo});
    H.card(ctx,S,'outcome-b',432,429,310,96,'Outcome B',{i:1,n:6,fill:C.indigo});
    leaves.forEach(([id,p],i)=>{
      const y=161+i*110;
      H.edge(ctx,S,'edge-'+id,[[755,i<2?229:477],[795,i<2?229:477],[795,y+41],[831,y+41]],{i:2,n:6});
      H.card(ctx,S,'analysis-'+id,850,y,378,82,(i%2?'Model 2':'Model 1')+'   p = '+p.toFixed(2),{i:2,n:6,fill:C.tealDk,stroke:selective&&id==='a2'?C.coral:undefined});
    });
    (S.labels !== false && H.card(ctx,S,'report',52,569,1176,53,selective?'Report only p = .03? The other paths matter.':'Report the choices; label exploratory results.',{i:5,n:6,fill:C.ink}));
    H.note(ctx,S,'Invented values; branches need not be independent.\nExploration is useful; selective reporting is the problem.');
    // Four choices, one at a time. Only the selected result travels to report.
    leaves.forEach(([id],i)=>{
      const y=202+i*110,branch=i<2?229:477;
      (S.clock>=(1.2+i*2.6)&&S.clock<(2.8+i*2.6)&&H.paint(ctx,S,'choice-carrier-'+id,'mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:1.2+i*2.6,end:2.8+i*2.6,path:[[292,357],[364,357],[364,branch],[755,branch],[795,branch],[795,y],[850,y]]})));
    });
    if(S.labels)(S.clock>=(11.8)&&S.clock<(14.4)&&H.paint(ctx,S,'report-carrier','mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:11.8,end:14.4,path:[[1040,353],[1040,368],[785,368],[785,548],[640,548],[640,569]],label:selective?'p = .03':undefined})));
  },{example:()=>leaves.map(([id,p])=>({id,p}))});
})();
