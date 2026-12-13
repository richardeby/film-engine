/* EXPLAIN.qcompSpeedups.draw(ctx,V,{p,t,alpha,labels,highlight,page:0|1=0}).
   Fixed evidence cutoff 2024-06, authored 2026-11-26; no live claims/benchmarks.
   Page 0: proven oracle search, polynomial quantum factoring (no proved
   classical lower bound), efficient simulation of specified Hamiltonians.
   Page 1: task-specific hopes, parity's absent asymptotic query speedup,
   unverified current practical status. t breathes highlights, never changes
   claim status. Parts: search,factoring,simulation OR applications,parity,
   current-status; each owns status,scope,claim,caveat. title,note separate.
   Complexity classes are not wall-clock benchmarks; costs depend on the model.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,C=window.FLAT.C,R=EX.kit;
  const cutoff='2024-06';
  const pages=[[
    ['search','PROVEN','oracle model','Search: Θ(√N) oracle queries','Best classical: Θ(N) queries'],
    ['factoring','PROVEN','algorithm','Factoring: polynomial in log N','Classical hardness remains unproved'],
    ['simulation','PROVEN','algorithm','Efficient Hamiltonian simulation','For specified models and precision']
  ],[
    ['applications','SUSPECTED','task-specific','Chemistry / optimization / ML','No general useful speedup established'],
    ['parity','ABSENT','asymptotic','Black-box parity: Θ(N) queries','A constant-factor saving is possible'],
    ['current-status','UNVERIFIED','2026 status','This is not a current benchmark','Refresh evidence before publication']
  ]];
  function draw(ctx,V,o={}){
    o=o||{};const s=K.begin(ctx,V,o);try{
      K.header(ctx,s,'Quantum speedups: qualify the claim','Evidence cutoff: June 2024 • authored November 2026');
      pages[o.page===1?1:0].forEach((row,i)=>K.part(ctx,s,row[0],'card',q=>{
        if (!s.labels && row[0] === 'current-status') return;
        const y=169+i*153;K.box(ctx,q,56,y,1168,132,C.navy);
        K.content(ctx,q,'status',row[1],80,y+49,36,i===2&&o.page===1?C.textDim:C.amberCore);
        K.content(ctx,q,'scope',row[2],80,y+100,36,C.textDim);
        K.content(ctx,q,'claim',row[3],388,y+49,38,C.text);
        (row[0]==='search'?K.content:K.text)(ctx,q,'caveat',row[4],388,y+100,36,C.textDim);
      }));
      K.note(ctx,s,'Not faster at every task; setup and readout costs matter.');
    }finally{ctx.restore();}
  }
  R.register('qcompSpeedups',{draw,cutoff});
})();
