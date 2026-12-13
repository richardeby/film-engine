/* EXPLAIN.research2Preregistration.draw(ctx,V,{p,t,labels,highlight,alpha,
   state:'registered'|'amended',parts,only,except}). A time-stamped analysis plan
   before outcomes are known; amendments remain disclosed, never erase original.
   Parts: plan/{hypothesis,outcome,sample,exclusions,analysis}, registration,
   amendment, study, link-*. No real registration, timestamp or approval badge. */
(function(){
  'use strict';const H=EXPLAIN.research2Kit,C=FLAT.C;
  H.register('research2Preregistration',(ctx,S)=>{
    S=H.mechanism(S);
    S.arrivals={registration:5,amendment:9,study:13.4};
    const amended=S.state==='amended';
    H.title(ctx,S,'Preregistration: make the plan inspectable','Record intended decisions before seeing the outcomes');
    H.group(ctx,'plan','card',()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>H.box(ctx,52,163,730,428,C.ink,hot?H.accent(S,hot):undefined),0,7,'plan');
      [['hypothesis','Hypothesis / research question'],['outcome','Primary outcome'],['sample','Sampling and stopping rule'],['exclusions','Exclusion rules'],['analysis','Planned analyses']].forEach(([id,label],i)=>
        H.card(ctx,S,id,78,184+i*78,678,62,label,{i,n:7,fill:i%2?C.indigo:C.tealDk}));
    });
    H.edge(ctx,S,'link-register',[[794,230],[847,230]],{i:4,n:7});
    H.card(ctx,S,'registration',866,163,362,138,'Time-stamped\nplan',{i:4,n:7,stroke:C.amber});
    H.card(ctx,S,'amendment',866,330,362,92,amended?'Change logged':'Original retained',{i:5,n:7,fill:C.indigo});
    H.edge(ctx,S,'link-study',[[1047,435],[1047,473]],{i:6,n:7});
    H.card(ctx,S,'study',866,490,362,101,'Run study\nand analyse',{i:6,n:7});
    H.note(ctx,S,'Locks in a record; changes must be transparent.\nDistinguish planned tests from exploratory analyses.');
    // The intact plan is recorded first, retained next, then used in the study.
    (S.clock>=(1.5)&&S.clock<(5)&&H.paint(ctx,S,'plan-carrier','mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:1.5,end:5,path:[[770,540],[810,540],[810,230],[866,230]]})));
    (S.clock>=(6)&&S.clock<(9)&&H.paint(ctx,S,'record-carrier','mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:6,end:9,path:[[1047,301],[1047,330]],label:'plan'})));
    (S.clock>=(10)&&S.clock<(13.4)&&H.paint(ctx,S,'study-carrier','mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:10,end:13.4,path:[[1047,422],[1047,490]]})));
  });
})();
