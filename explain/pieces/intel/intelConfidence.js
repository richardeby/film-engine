/* EXPLAIN.intelConfidence.draw(ctx,V,{p,t,labels,highlight,levels,title})
   highlight: 'low'|'moderate'|'high'; levels: three {id,label,lines} cards.
   Qualitative analytic confidence, NOT numeric likelihood or a correctness guarantee. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  const levels=[
    {id:'low',label:'Low',lines:['Scant, fragmentary','or questionable','information']},
    {id:'moderate',label:'Moderate',lines:['Credible, plausible','information; gaps','limit confidence']},
    {id:'high',label:'High',lines:['High-quality','information; sound','basis for judgment']}
  ];
  H.register('intelConfidence',(ctx,o)=>{
    const rows=Array.isArray(o.levels)&&o.levels.length===3&&o.levels.every(d=>d&&typeof d==='object')?o.levels:levels;
    H.heading(ctx,o,'How strong is the basis for a judgment?','Low, moderate and high analytic confidence');
    rows.forEach((d,i)=>window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=> (H.item(ctx,240+i*400,374,window.EXPLAIN.parts.progress(H.part(o,i,3)),()=>{
      H.box(ctx,-184,-201,368,429,C.ink,H.on(o,d.id)?C.coral:C.tealDk);
      H.icon(ctx,'search',0,-116,88,C.tealLt,o.t);
      // Identical decorative source tiles: no implied count-to-confidence rule.
      for(let j=0;j<5;j++)H.circle(ctx,-64+j*32,-40,6,C.tealLt);
      {H.text(ctx,d.label,0,24,1,{size:44,align:'center'});H.lines(ctx,d.lines,0,90,1,{align:'center',color:C.textDim});}
    }))));
    H.note(ctx,o,'Confidence concerns evidence and reasoning; high does not mean certain.');
  },{levels});
})();
