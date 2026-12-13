/* EXPLAIN.mresearchABTest.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'results'|'plan',nA:1000,xA:100,nB:1000,xB:120,
   baseline:.10,target:.12,parts,only,except}).
   model(o): observed rates, difference (B-A), approximate unpooled normal 95%
   interval (only if each arm has >=10 successes AND failures), and equal-arm
   planning n for two-sided alpha=.05, power=.80, independent binary outcomes.
   Planning uses a normal approximation, no continuity correction. n<=1e8;
   .001<=baseline,target<=.999; absolute planning difference >=.001.
   highlight: a|b|difference|plan. Illustrative counts; no automatic winner.
   All data stay fixed during p/t animation. Random assignment, one fixed
   analysis and no interference assumed. Not a sequential-testing calculator. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 function model(o={}){
  const nA=o.nA===undefined?1000:o.nA,nB=o.nB===undefined?1000:o.nB,xA=o.xA===undefined?100:o.xA,xB=o.xB===undefined?120:o.xB;
  const baseline=o.baseline===undefined?.10:o.baseline,target=o.target===undefined?.12:o.target;
  if(!H.integer(nA,1,1e8)||!H.integer(nB,1,1e8)||!H.integer(xA,0,nA)||!H.integer(xB,0,nB))return H.bad('Use integer successes between zero and each arm size.');
  if(!H.valid(baseline,.001,.999)||!H.valid(target,.001,.999)||Math.abs(target-baseline)<.001)return H.bad('Planning rates: .001.. .999; difference at least .001.');
  const a=xA/nA,b=xB/nB,difference=b-a,se=Math.sqrt(a*(1-a)/nA+b*(1-b)/nB),eligible=Math.min(xA,nA-xA,xB,nB-xB)>=10;
  const average=(baseline+target)/2,z=1.959963984540054,powerZ=.8416212335729143;
  const perArm=Math.ceil((z*Math.sqrt(2*average*(1-average))+powerZ*Math.sqrt(baseline*(1-baseline)+target*(1-target)))**2/(target-baseline)**2);
  return {ok:true,nA,nB,xA,xB,a,b,difference,interval:eligible?[difference-z*se,difference+z*se]:null,baseline,target,perArm};
 }
 const signed=v=>(v>0?'+':'')+K.format(v*100,H.fmt1);
 K.register('mresearchABTest',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  if(S.mode!==undefined&&!['results','plan'].includes(S.mode))return H.problem(ctx,S,'Use mode: results or plan.');
  const M=model(S);if(!M.ok)return H.problem(ctx,S,M.error);
  H.heading(ctx,S,'A/B tests: compare randomized groups','Illustrative conversions / participants; planned analysis.');
  if(S.mode==='plan'){
   H.panel(ctx,S,'assumptions',52,175,562,385,'Plan before collecting',T=>{
    H.text(ctx,T,'baseline','Baseline rate: '+K.format(M.baseline,H.pct),76,281);
    H.text(ctx,T,'target','Detect a change to '+K.format(M.target,H.pct),76,340);
    H.text(ctx,T,'alpha','Two-sided alpha: 5%',76,410);
    H.text(ctx,T,'power','Power at target: 80%',76,469);
    H.text(ctx,T,'allocation','Equal group sizes',76,529,H.dim);
   });
   H.panel(ctx,S,'plan',666,175,562,385,'Approximate sample size',T=>{
    H.text(ctx,T,'n',K.format(M.perArm,H.fmt)+' per group',690,303,{size:46,color:C.amberCore});
    H.text(ctx,T,'method','Two-proportion\nnormal approximation',690,391);
    H.annotation(ctx,T,'scope','Independent binary outcomes;\nno continuity correction.',690,499,H.dim);
   });
   H.note(ctx,S,'Size depends on baseline, effect, alpha and power.\nPlan stopping. Repeated peeking needs adjustment.');
  }else{
   H.annotation(ctx,S,'random-assignment','Random assignment → A or B',52,158,H.dim);
   [['a','A — control',M.nA,M.xA,M.a,52],['b','B — variant',M.nB,M.xB,M.b,666]].forEach(d=>H.panel(ctx,S,d[0],d[5],174,562,277,d[1],T=>{
    H.text(ctx,T,'count',K.format(d[3],H.fmt)+' / '+K.format(d[2],H.fmt),d[5]+24,278);
    H.text(ctx,T,'rate',K.format(d[4],H.pct),d[5]+24,332,{size:42,color:C.amberCore});
    H.scope(ctx,T,'bar','bar',U=>{H.rect(ctx,d[5]+24,357,514,18,C.ink,U.q);if(d[4]>0)H.rect(ctx,d[5]+24,357,514*d[4],18,U.hot?C.coral:C.tealLt,U.q);});
    H.text(ctx,T,'zero','0%',d[5]+24,424,H.dim);H.text(ctx,T,'hundred','100%',d[5]+538,424,{align:'right',color:C.textDim});
   }));
   H.scope(ctx,S,'difference','group',T=>{
    H.annotation(ctx,T,'estimate','Observed B − A: '+signed(M.difference)+' percentage points',52,513,H.amber);
    H.annotation(ctx,T,'interval',M.interval?'Approx. 95% interval: '+signed(M.interval[0])+' to '+signed(M.interval[1])+' points':'Too sparse for this normal interval.',52,571);
   });
   H.note(ctx,S,'Higher conversion alone does not prove improvement.\nPlan sample size, duration, metric and stopping rule.');
  }
 }),model});
})();
