/* EXPLAIN.mresearchSampling.draw(ctx,V,{p,t,alpha,labels,highlight,
   N:48,n:12,respondents:8,seed:8,parts,only,except}).
   model(o) -> selected member IDs and illustrative response subset.
   Uses EXPLAIN.sampling.select at DRAW/MODEL time (research pack dependency).
   4<=N<=60, 1<=n<=min(N,24), 0<=respondents<=n, integer seed 0..2147483647.
   highlight: frame|sample|response|selection. Equal-probability selection
   from a complete assumed frame, without replacement. No response model. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 function model(o={}){
   const N=o.N===undefined?48:o.N,n=o.n===undefined?12:o.n,r=o.respondents===undefined?Math.min(8,n):o.respondents,seed=o.seed===undefined?8:o.seed;
   if(!H.integer(N,4,60)||!H.integer(n,1,Math.min(N,24))||!H.integer(r,0,n)||!H.integer(seed,0,2147483647))return H.bad('Use integer N:4..60, n:1..24, respondents:0..n.');
   if(!EXPLAIN.sampling||typeof EXPLAIN.sampling.select!=='function')return H.bad('Load the research sampling piece before drawing.');
   const selected=EXPLAIN.sampling.select(N,n,seed);return {ok:true,N,n,respondents:r,selected,responseIds:selected.slice(0,r),chance:n/N};
 }
 K.register('mresearchSampling',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  const M=model(S);if(!M.ok)return H.problem(ctx,S,M.error);
  H.heading(ctx,S,'Sampling: whom do you actually hear?','Illustrative counts; assume a complete population list.');
  H.panel(ctx,S,'frame',52,173,478,310,'Sampling frame: '+M.N,T=>{
   for(let i=0;i<M.N;i++)H.scope(ctx,T,'member-'+i,'mark',U=>H.dot(ctx,84+i%12*37,267+Math.floor(i/12)*38,10,U.hot?C.coral:M.selected.includes(i)?C.amber:C.tealLt,U.q));
  });
  H.arrow(ctx,S,'selection',[[551,326],[724,326]]);
  H.panel(ctx,S,'sample',748,173,480,310,'Invited sample: '+M.n,T=>{
   M.selected.forEach((id,k)=>H.scope(ctx,T,'member-'+id,'mark',U=>H.dot(ctx,790+k%8*54,271+Math.floor(k/8)*54,13,U.hot?C.coral:C.amber,U.q,k>=M.respondents)));
   H.text(ctx,T,'legend','Solid = responded',772,456,H.amber);
  });
  H.annotation(ctx,S,'selection-chance','Selection chance = n / N = '+K.format(M.chance,H.pct),52,541);
  H.annotation(ctx,S,'response','Responses: '+M.respondents+' of '+M.n+' invited (illustrative)',52,590,H.amber);
  H.note(ctx,S,'Random selection can still yield unrepresentative replies.\nCheck coverage and nonresponse. Size alone cannot fix bias.');
 }),model});
})();
