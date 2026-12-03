/* EXPLAIN.startupPivots.draw(ctx,V,{p,t,alpha,labels,highlight,
   kind:'customer'|'product'|'channel',decision:'pivot'|'persevere',
   parts,only,except}). Fictional before/evidence/next-test relationship.
   States are discrete, never a simulation of business outcomes.
   Parts: before, evidence, after, evidence-link, decision-link, stable-goal,
   title,note. Customer/product/channel are examples, not an exhaustive list. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit;
  const CASES={customer:{before:['All local shops'],after:['Busy salons'],evidence:['Salons describe','the main pain.']},product:{before:['Booking calendar'],after:['Reminder service'],evidence:['Missed visits are','the main pain.']},channel:{before:['Paid ads'],after:['Salon referrals'],evidence:['Referred users','engage more.']}};
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Pivots: revise the strategy','Use evidence to revise an important assumption.');
    const kind=H.value(o,'kind','customer'),decision=H.value(o,'decision','pivot');
    if(!Object.prototype.hasOwnProperty.call(CASES,kind)||!['pivot','persevere'].includes(decision))return H.error(ctx,S,['Kind: customer, product or channel.','Decision: pivot or persevere.']);
    const a=CASES[kind],pivot=decision==='pivot';
    const cards=[['before','Before',a.before,C.blue],['evidence','Evidence',pivot?a.evidence:['Evidence supports','the current idea.'],C.amber],['after',pivot?'Next hypothesis':'Persevere',pivot?a.after:a.before,C.teal]];
    cards.forEach((c,i)=>H.part(ctx,S,c[0],'card',(q,h)=>{
      const x=56+i*402;H.panel(ctx,x,212,364,270,c[3],q,h,S.t);
      H.text(ctx,S,'heading',c[1],x+20,273,q,{size:38});
      H.lines(ctx,S,'detail',c[2],x+20,356,q,{size:36});
      (i !== 1 || S.labels !== false) && H.text(ctx,S,'role',i===1?'Fictional finding':kind,x+20,454,q,{color:C.textDim});
    }));
    H.arrow(ctx,S,'evidence-link',[[424,341],[450,341]]);
    H.arrow(ctx,S,'decision-link',[[826,341],[852,341]]);
    (S.labels !== false && H.part(ctx,S,'stable-goal','card',(q,h)=>{
      H.panel(ctx,56,522,1168,78,C.teal,q,h,S.t);
      H.text(ctx,S,'goal','Underlying goal: reduce missed bookings.',80,574,q,{size:38});
    }));
    H.note(ctx,S,[pivot?'Change an assumption, then test the new direction.':'Keep the direction, then continue testing and improving.','Illustrative decision; a pivot does not guarantee success.']);
  });}H.register('startupPivots',{draw,CASES});
})();
