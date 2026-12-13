/* EXPLAIN.startupPMFSignals.draw(ctx,V,{p,t,alpha,labels,highlight,
   focus:'all'|'retention'|'payment'|'pull'|'context',parts,only,except}).
   Qualitative signals, not a diagnostic score or universal PMF threshold.
   Retention uses a clearly schematic, unnumbered cohort curve; no fake data.
   Parts: retention (owns curve/axes), payment (owns repeat), pull (owns
   referrals), context, title,note. t pulses symbolic repeat/referral dots. */
(function(){'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.startupKit, K=E.kit;
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Signals of product–market fit','Look for sustained demand in a defined segment.');
    const cards=[['retention','Retention',['People return','for core value.'],C.teal],['payment','Paid demand',['Customers buy','and renew.'],C.blue],['pull','Customer pull',['Referrals and','inbound demand.'],C.amber]];
    cards.forEach((a,i)=>H.part(ctx,S,a[0],'card',(q,h)=>{
      const x=56+i*402;H.panel(ctx,x,180,364,338,a[3],q,Math.max(h,o.focus===a[0]?1:0),S.t);
      H.text(ctx,S,'heading',a[1],x+18,238,q,{size:36});
      if(i===0){
        H.part(ctx,S,'axes','axis',r=>H.line(ctx,[[x+30,278],[x+30,382],[x+334,382]],C.dusk,r,2));
        H.part(ctx,S,'curve','edge',(r,k)=>H.line(ctx,[[x+30,280],[x+90,325],[x+150,343],[x+215,347],[x+334,347]],H.ink(a[3],k),r,5));
      }else if(i===1){H.part(ctx,S,'repeat','mark',(r,k)=>{
        const col=H.ink(a[3],k);
        H.rect(ctx,x+120,290,124,76,C.indigo,r);H.line(ctx,[[x+139,331],[x+170,352],[x+221,308]],col,r,5);
        F.arrow(ctx,[[x+262,289],[x+303,320],[x+294,365],[x+257,380]],r,{color:col,width:3,smooth:false});
        H.dot(ctx,x+277,274,5+Math.sin(S.t*2),col,r);
      });}else{H.part(ctx,S,'referrals','group',(r,k)=>{
        const col=H.ink(a[3],k);H.dot(ctx,x+74,332,18,col,r);
        [[x+276,290],[x+276,375]].forEach(pt=>{H.line(ctx,[[x+98,332],pt],col,r,3);H.dot(ctx,pt[0],pt[1],13+Math.sin(S.t*2)*.8,col,r);});
      });}
      H.lines(ctx,S,'detail',a[2],x+18,444,q);
    }));
    if(S.labels) H.part(ctx,S,'context','card',(q,h)=>{
      H.panel(ctx,56,548,1168,58,C.amber,q,Math.max(h,o.focus==='context'?1:0),S.t);
      H.text(ctx,S,'text','Check cohorts, time, segment, and acquisition economics.',78,588,q);
    });
    H.note(ctx,S,['Signals require context; no single metric proves fit.','Schematic curve; no numeric threshold or measured data.']);
  });}K.register('startupPMFSignals',{draw});
})();
