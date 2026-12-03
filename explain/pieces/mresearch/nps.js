/* EXPLAIN.mresearchNPS.draw(ctx,V,{p,t,alpha,labels,highlight,
   counts:[2,3,4,5,6,5,5,15,15,20,20],parts,only,except}).
   model(o) accepts 11 integer frequency counts (ratings 0..10), sum>0,
   each <=1e7. Unweighted valid responses only. Detractors 0..6, passives 7..8,
   promoters 9..10. NPS=100*(promoters-detractors)/valid responses; not a %.
   highlight: detractors|passives|promoters|score|limits. Scale cells encode
   rating positions, NOT frequencies; summary bar widths encode frequencies.
   Illustrative responses; no growth prediction, benchmark or causal claim. */
(function(){'use strict';const H=EXPLAIN.mresearchKit,C=FLAT.C;
 function model(o={}){
  const counts=o.counts===undefined?[2,3,4,5,6,5,5,15,15,20,20]:o.counts;
  if(!Array.isArray(counts)||counts.length!==11||!counts.every(v=>H.integer(v,0,1e7)))return H.bad('Provide 11 nonnegative integer counts for ratings 0..10.');
  const n=counts.reduce((a,b)=>a+b,0);if(!n)return H.bad('NPS is undefined with zero valid responses.');
  const detractors=counts.slice(0,7).reduce((a,b)=>a+b,0),passives=counts[7]+counts[8],promoters=counts[9]+counts[10];
  return {ok:true,counts:counts.slice(),n,detractors,passives,promoters,score:100*(promoters-detractors)/n};
 }
 H.register('mresearchNPS',(ctx,S)=>{
  const M=model(S);if(!M.ok)return H.problem(ctx,S,M.error);
  H.heading(ctx,S,'Net Promoter Score (NPS)','How likely are you to recommend us to a friend or colleague?');
  const groups=[['detractors',0,6,'Detractors',C.blue],['passives',7,8,'Passives',C.tealDk],['promoters',9,10,'Promoters',C.teal]];
  groups.forEach(g=>H.scope(ctx,S,g[0],'group',T=>{
   for(let i=g[1];i<=g[2];i++)H.scope(ctx,T,'rating-'+i,'cell',U=>{H.rect(ctx,52+i*107,174,98,64,U.hot?C.coral:g[4],U.q);H.text(ctx,U,'number',String(i),101+i*107,220,{align:'center'});});
   H.text(ctx,T,'heading',g[3],52+(g[1]+g[2])*53.5+49,293,{align:'center'});
   H.text(ctx,T,'range',g[1]+'–'+g[2],52+(g[1]+g[2])*53.5+49,336,{align:'center',color:C.textDim});
  }));
  H.text(ctx,S,'low','0 = not at all likely',52,388,{color:C.textDim});H.text(ctx,S,'high','10 = extremely likely',1228,388,{align:'right',color:C.textDim});
  let offset=0;
  groups.forEach(g=>{const x=52+1176*offset/M.n,w=1176*M[g[0]]/M.n;offset+=M[g[0]];H.scope(ctx,S,'share-'+g[0],'bar',T=>{if(w>0)H.rect(ctx,x,420,w,24,T.hot?C.coral:g[4],T.q);});});
  H.annotation(ctx,S,'counts','Illustrative: '+H.fmt(M.n)+' valid responses',52,492);
  H.annotation(ctx,S,'score',H.pct(M.promoters/M.n)+' promoters − '+H.pct(M.detractors/M.n)+' detractors = '+H.fmt(M.score,1),52,554,{size:40,color:C.amberCore});
  H.annotation(ctx,S,'limits','NPS: −100 to +100. Passives stay in the denominator.\nResponse bias matters; no explanation or growth forecast.',52,621,{color:C.textDim,weight:400});
 },{model});
})();
