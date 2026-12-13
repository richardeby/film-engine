/* EXPLAIN.startupProblemSolution.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   highlight:'evidence',evidence:'hypothesis'|'supported',parts,only,except}).
   Fictional appointment-reminder example; supported means a stated teaching
   scenario, not an empirical result or proof of product-market fit.
   Parts: customer, problem, solution (each owns labels/icon), problem-link,
   test-link, evidence, title, note. State is discrete; p is build only. */
(function(){'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.startupKit, K=E.kit;
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Problem–solution fit','A specific customer, a real problem, a testable response.');
    const supported=o.evidence==='supported';
    const cards=[['customer','Customer',['Local salons','Book appointments'],C.blue],['problem','Problem',['Missed bookings','Waste staff time'],C.coral],['solution','Solution test',['Send reminders','Track attendance'],C.teal]];
    cards.forEach((a,i)=>H.part(ctx,S,a[0],'card',(q,h)=>{
      const x=56+i*402;H.panel(ctx,x,190,364,300,a[3],q,h,S.t);
      H.text(ctx,S,'heading',a[1],x+24,245,q,{size:40});
      H.part(ctx,S,'symbol','mark',(r,k)=>{
        const col=H.ink(a[3],k);
        if(i===0){H.dot(ctx,x+182,293,18,col,r);H.rect(ctx,x+147,316,70,27,col,r);}
        else if(i===1){H.line(ctx,[[x+160,281],[x+204,325]],col,r,7);H.line(ctx,[[x+204,281],[x+160,325]],col,r,7);}
        else {H.line(ctx,[[x+151,302],[x+174,325],[x+215,282]],col,r,7);}
      });
      H.lines(ctx,S,'detail',a[2],x+24,397,q);
    },i,3));
    H.arrow(ctx,S,'problem-link',[[424,338],[450,338]]);
    H.arrow(ctx,S,'test-link',[[826,338],[852,338]]);
    (S.labels !== false && H.part(ctx,S,'evidence','card',(q,h)=>{
      H.panel(ctx,56,520,1168,78,supported?C.teal:C.amber,q,h,S.t);
      H.text(ctx,S,'finding',supported?'Observed fewer missed bookings in the test.':'Hypothesis: reminders could reduce missed bookings.',80,573,q);
    }));
    H.note(ctx,S,[supported?'Evidence supports this solution for this problem.':'Test with the intended users in their real workflow.','Fictional example; not proof of product–market fit.']);
  });}
  K.register('startupProblemSolution',{draw});
})();
