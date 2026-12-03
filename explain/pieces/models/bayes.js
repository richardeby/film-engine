/* EXPLAIN.modelsBayes.draw(ctx,V,{p,t,labels,alpha,highlight,
   population:'rare'|'common',parts,only,except}). Default rare.
   counts(population) -> exact synthetic count table, rates and posterior.
   1,000 items, sensitivity 80%, false-positive rate 10%; base rate 1% or 10%.
   Parts: population, faulty/{heading,flagged,clear}, sound/{heading,flagged,clear},
   posterior, link-faulty, link-sound. Cards are NOT area-scaled.
   Bayes is a probability identity, not a heuristic; inputs can be wrong. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  function counts(population='rare'){
    if(!['rare','common'].includes(population))return {error:'population: rare or common'};
    const total=1000,faulty=population==='rare'?10:100,sound=total-faulty;
    const truePositive=faulty*8/10,falsePositive=sound/10,flagged=truePositive+falsePositive;
    return {total,faulty,sound,truePositive,falsePositive,falseNegative:faulty-truePositive,
      trueNegative:sound-falsePositive,flagged,baseRate:faulty/total,sensitivity:.8,falsePositiveRate:.1,posterior:truePositive/flagged};
  }
  H.register('modelsBayes',(ctx,s)=>{
    const m=counts(s.population);if(m.error)return H.error(ctx,s,m.error);
    H.heading(ctx,s,'Base rates and Bayes','Flags 80% of faults and 10% of sound items.');
    H.card(ctx,s,'population',265,139,750,73,'1,000 items; '+m.faulty+' faulty ('+(m.baseRate*100)+'%)');
    H.arrow(ctx,s,'link-faulty',[[510,215],[330,249]],{i:1,n:3});
    H.arrow(ctx,s,'link-sound',[[770,215],[950,249]],{i:1,n:3});
    H.group(ctx,'faulty','group',()=>{
      H.text(ctx,s,'heading',m.faulty+' faulty',335,282,{align:'center',color:C.amber});
      H.card(ctx,s,'flagged',65,320,260,165,m.truePositive+' flagged\nFaulty',{color:C.tealDk,i:1,n:3});
      H.card(ctx,s,'clear',345,320,260,165,m.falseNegative+'\nNot flagged\nFaulty',{color:C.indigo,i:1,n:3});
    });
    H.group(ctx,'sound','group',()=>{
      H.text(ctx,s,'heading',m.sound+' sound',945,282,{align:'center',color:C.blueLt});
      H.card(ctx,s,'flagged',675,320,260,165,m.falsePositive+' flagged\nSound',{color:C.dusk,i:1,n:3});
      H.card(ctx,s,'clear',955,320,260,165,m.trueNegative+'\nNot flagged\nSound',{color:C.indigo,i:1,n:3});
    });
    (s.labels !== false && H.card(ctx,s,'posterior',65,505,1150,105,m.truePositive+' faulty + '+m.falsePositive+' sound = '+m.flagged+' flags\nFaulty among flags: '+m.truePositive+' / '+m.flagged+' = '+(100*m.posterior).toFixed(1)+'% (rounded)',{i:2,n:3}));
    H.note(ctx,s,'Bayes is an identity; using a relevant base rate takes care.\nWrong rates mislead. Boxes are not proportional to counts.');
    return m;
  },{counts});
})();
