/* EXPLAIN.startupSurvival.draw(ctx,V,{p,t,alpha,labels,highlight,
   view:'cohort'|'scope',parts,only,except}). Historical US BLS establishment
   cohort: March 2013 to March 2023, 34.7% operating at ten years.
   Verified by Claude against BLS, The Economics Daily, January 2024, as
   confirmed by the user in Entrepreneurship, fix round 1. Verification is
   recorded locally; this authoring process did not fetch the source.
   Citation: "34.7 percent of business establishments born in 2013 were still
   operating in 2023". Primary source:
   https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm
   The on-screen source attribution wraps across two 36px lines.
   No invented intermediate years, probability forecast, firm/startup failure
   claim, or live data. Bars are exact 100 and 34.7 on the same 0..100 scale.
   Parts: cohort, survivors, axis, scope, source-status,title,note.
   Each bar owns its caption and percent. t pulses the source-status mark only. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit;
  const SOURCE={agency:'U.S. Bureau of Labor Statistics',program:'Business Employment Dynamics',cohort:'March 2013',observed:'March 2023',years:10,percent:34.7,verifiedLocally:true,verifiedBy:'Claude',verificationBasis:'User confirmation in Entrepreneurship, fix round 1',url:'https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm',citation:'BLS, The Economics Daily, January 2024: 34.7 percent of business establishments born in 2013 were still operating in 2023'};
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'How often establishments survive','US BLS · March 2013 cohort · Observed March 2023');
    const x=56,w=1168;
    [['cohort','At birth · March 2013',100,194,C.blue],['survivors','Still operating · March 2023',SOURCE.percent,365,C.teal]].forEach(a=>H.part(ctx,S,a[0],'bar',(q,h)=>{
      H.text(ctx,S,'caption',a[1],56,a[3],q,{size:38});
      H.text(ctx,S,'percent',H.fmt(a[2],1)+'%',1224,a[3],q,{align:'right',size:44,color:a[4]});
      H.rect(ctx,x,a[3]+24,w,70,C.indigo,q);
      H.rect(ctx,x,a[3]+24,w*a[2]/100,70,H.ink(a[4],h),q);
    }));
    H.part(ctx,S,'axis','axis',q=>{
      [0,25,50,75,100].forEach(n=>{
        H.line(ctx,[[x+w*n/100,467],[x+w*n/100,477]],C.blueLt,q,2);
        H.text(ctx,S,'tick-'+n,n+'%',x+w*n/100,518,q,{align:n===0?'left':n===100?'right':'center'});
      });
    });
    (S.labels !== false && H.part(ctx,S,'scope','legend',(q,h)=>{
      if(o.view==='scope')H.panel(ctx,56,540,1168,58,C.amber,q,Math.max(h,1),S.t);
      H.text(ctx,S,'meaning','Business locations; survival does not mean profitability.',70,581,q,{size:36});
    }));
    (S.labels !== false && H.part(ctx,S,'source-status','mark',(q,h)=>{
      H.dot(ctx,65,608,6+Math.sin(S.t*2),H.ink(C.amber,h),q);
      H.text(ctx,S,'status','Source: BLS Business Employment Dynamics',84,621,q,{color:C.amberCore});
      H.text(ctx,S,'publication','(The Economics Daily, January 2024)',84,661,q,{color:C.amberCore});
    }));
    (S.labels !== false && H.part(ctx,S,'note','legend',q=>H.text(ctx,S,'limit','One cohort; not a forecast or a venture-startup failure rate.',56,703,q,{color:C.textDim})));
  });}H.register('startupSurvival',{draw,SOURCE});
})();
