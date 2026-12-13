/* EXPLAIN.mresearchNPS.draw(ctx,V,{p,t,alpha,labels,highlight,
   counts:[2,3,4,5,6,5,5,15,15,20,20],parts,only,except}).
   model(o) accepts 11 integer frequency counts (ratings 0..10), sum>0,
   each <=1e7. Unweighted valid responses only. Detractors 0..6, passives 7..8,
   promoters 9..10. NPS=100*(promoters-detractors)/valid responses; not a %.
   highlight: detractors|passives|promoters|score|limits. Scale cells encode
   rating positions, NOT frequencies; summary bar widths encode frequencies.
   Illustrative responses; no growth prediction, benchmark or causal claim. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 function model(o={}){
  const counts=o.counts===undefined?[2,3,4,5,6,5,5,15,15,20,20]:o.counts;
  if(!Array.isArray(counts)||counts.length!==11||!counts.every(v=>H.integer(v,0,1e7)))return H.bad('Provide 11 nonnegative integer counts for ratings 0..10.');
  const n=counts.reduce((a,b)=>a+b,0);if(!n)return H.bad('NPS is undefined with zero valid responses.');
  const detractors=counts.slice(0,7).reduce((a,b)=>a+b,0),passives=counts[7]+counts[8],promoters=counts[9]+counts[10];
  return {ok:true,counts:counts.slice(),n,detractors,passives,promoters,score:100*(promoters-detractors)/n};
 }
 K.register('mresearchNPS',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  const M=model(S);if(!M.ok)return H.problem(ctx,S,M.error);
  const time=S.clock,starts=[1.3,4,6.7],centers=[];
  const promoter=K.format(M.promoters/M.n,H.pct),detractor=K.format(M.detractors/M.n,H.pct);
  const result=K.format(M.score,H.fmt1),prefix=promoter+' promoters − '+detractor+' detractors = ';
  ctx.save();ctx.font=FLAT.font(40);
  const width=text=>ctx.measureText(text).width;
  const px=52+width(promoter)/2,dx=52+width(promoter+' promoters − ')+width(detractor)/2;
  const rx=52+width(prefix)+width(result)/2;
  const promoterEnd=52+width(promoter),detractorStart=52+width(promoter+' promoters − ');
  const detractorEnd=detractorStart+width(detractor),resultStart=52+width(prefix);
  ctx.restore();
  H.heading(ctx,S,'Net Promoter Score (NPS)','How likely are you to recommend us to a friend or colleague?');
  const groups=[['detractors',0,6,'Detractors',C.blue],['passives',7,8,'Passives',C.tealDk],['promoters',9,10,'Promoters',C.teal]];
  groups.forEach(g=>H.scope(ctx,S,g[0],'group',T=>{
   for(let i=g[1];i<=g[2];i++)H.scope(ctx,T,'rating-'+i,'cell',U=>{H.rect(ctx,52+i*107,174,98,64,U.hot?C.coral:g[4],U.q);H.text(ctx,U,'number',String(i),101+i*107,220,{align:'center'});});
   H.text(ctx,T,'heading',g[3],52+(g[1]+g[2])*53.5+49,293,{align:'center'});
   H.text(ctx,T,'range',g[1]+'–'+g[2],52+(g[1]+g[2])*53.5+49,336,{align:'center',color:C.textDim});
  }));
  H.text(ctx,S,'low','0 = not at all likely',52,388,H.dim);H.text(ctx,S,'high','10 = extremely likely',1228,388,{align:'right',color:C.textDim});
  let offset=0;
  groups.forEach((g,i)=>{const x=52+1176*offset/M.n,w=1176*M[g[0]]/M.n;offset+=M[g[0]];centers.push(x+w/2);
   H.scope(ctx,S,'share-'+g[0],'bar',T=>{
    const ink=FLAT.smooth(FLAT.seg(time,starts[i]+1.9,starts[i]+2.5)),color=T.hot?C.coral:g[4];
    if(w>0){H.rect(ctx,x,420,w,24,ink<1?FLAT.mixHex(C.ink,color,.28):color,T.q);
     if(ink>0&&ink<1){ctx.save();ctx.beginPath();ctx.rect(x,420,w*ink,24);ctx.clip();H.rect(ctx,x,420,w,24,color,T.q);ctx.restore();}}
    // not yet in EXPLAIN.motion: arrival cannot outline shares narrower than its inset.
    if(w>6)EXPLAIN.motion.arrival(ctx,FLAT.seg(time,starts[i]+1.9,starts[i]+1.9+.3),[x,418,w,28]);
   });
  });
  H.annotation(ctx,S,'counts','Illustrative: '+K.format(M.n,H.fmt)+' valid responses',52,492);
  // Unknown operands keep their final slots. Never equate the subtraction
  // with a partially counted answer: the answer counts in a separate pill,
  // then lands to complete the equation only when it is correct.
  if(time>=14.7)H.annotation(ctx,S,'score',prefix+result,52,554,{size:40,color:C.amberCore});
  else if(S.labels)H.scope(ctx,S,'score','label',T=>K.paint(ctx,{p:T.q,ease:'linear'},()=>{
   [[time>=10.7?promoter:'?',52],[' promoters − ',promoterEnd],
    [time>=12.6?detractor:'?',detractorStart],[' detractors = ',detractorEnd],['?',resultStart]]
    .forEach(([text,x])=>FLAT.text(ctx,text,x,554,{size:40,color:T.hot?C.coral:C.amberCore}));
  }));
  H.annotation(ctx,S,'limits','NPS: −100 to +100. Passives stay in the denominator.\nResponse bias matters; no explanation or growth forecast.',52,621,H.muted);
  H.scope(ctx,S,'response-token','mark',T=>{
   groups.forEach((g,i)=>EXPLAIN.motion.mover(ctx,time,{start:starts[i],end:starts[i]+1.9,
    path:[[101+(g[1]+g[2])*53.5,350],[640,350],[640,405],[centers[i],405],[centers[i],432]]}));
   // All three shares join the denominator. Only promoter and detractor
   // percentages then travel into the subtraction, one operand at a time.
   EXPLAIN.motion.mover(ctx,time,{start:9.5,end:10.7,path:[[centers[2],432],[centers[2],510],[px,510],[px,542]],label:promoter});
   EXPLAIN.motion.mover(ctx,time,{start:11.4,end:12.6,path:[[centers[0],432],[centers[0],460],[840,460],[840,510],[dx,510],[dx,542]],label:detractor});
   EXPLAIN.motion.arrival(ctx,FLAT.seg(time,10.7,10.7+.3),[px-50,516,100,48]);EXPLAIN.motion.arrival(ctx,FLAT.seg(time,12.6,12.6+.3),[dx-50,516,100,48]);
   const counted=K.format(M.score*FLAT.smooth(FLAT.seg(time,12.9,14)),H.fmt1);
   EXPLAIN.motion.mover(ctx,time,{start:12.9,end:14.7,label:counted,position:()=>[rx,FLAT.lerp(482,542,FLAT.smooth(FLAT.seg(time,14,14.7)))]});
   EXPLAIN.motion.arrival(ctx,FLAT.seg(time,14.7,14.7+.3),[rx-48,516,96,48]);
   if(T.hot)H.line(ctx,[[52,568],[1228,568]],C.coral,3);
  });
 },'mresearchNPS'),model});
})();
