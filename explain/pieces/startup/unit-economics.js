/* EXPLAIN.startupUnitEconomics.draw(ctx,V,{p,t,alpha,labels,highlight,
   acquisitionSpend:1200,newCustomers:20,monthlyRevenue:30,grossMargin:.8,
   lifetimeMonths:12,parts,only,except}); model(o) returns validated arithmetic.
   CAC=spend/customers; estimated gross-profit LTV=revenue*margin*lifetime;
   simple payback=CAC/monthly gross profit. Zero gross profit => payback:null.
   Bounds: spend 0..1e6, integer customers 1..1e6, revenue 0..1e4,
   margin 0..1, lifetime 0..1200 months. Illustrative, undiscounted, constant
   economics; no churn model, cohort forecast, overhead or advice.
   Parts: cac, ltv, payback, comparison (owns cac-bar/ltv-bar/scale), title,note. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit, K=E.kit;
  function model(o={}){
    const spend=H.value(o,'acquisitionSpend',1200),customers=H.value(o,'newCustomers',20),revenue=H.value(o,'monthlyRevenue',30),margin=H.value(o,'grossMargin',.8),months=H.value(o,'lifetimeMonths',12);
    if(!H.valid(spend,0,1e6)||!H.valid(customers,1,1e6)||!Number.isInteger(customers))return H.bad(['Spend: $0–$1,000,000.','New customers: a whole number from 1 to 1,000,000.']);
    if(!H.valid(revenue,0,1e4)||!H.valid(margin,0,1)||!H.valid(months,0,1200))return H.bad(['Monthly revenue: $0–$10,000; margin: 0–1.','Expected lifetime: 0–1,200 months.']);
    const cac=spend/customers,monthlyGrossProfit=revenue*margin,ltv=monthlyGrossProfit*months,payback=monthlyGrossProfit>0?cac/monthlyGrossProfit:null,ratio=cac>0?ltv/cac:null;
    if(![cac,monthlyGrossProfit,ltv,payback===null?0:payback,ratio===null?0:ratio].every(Number.isFinite))return H.bad('Inputs exceed finite numeric precision.');
    return {ok:true,spend,customers,revenue,margin,months,cac,monthlyGrossProfit,ltv,payback,ratio};
  }
  function draw(ctx,V,o={}){const m=model(o);H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Unit economics','Illustrative customer economics · USD');
    if(!m.ok)return H.error(ctx,S,m.error);
    const rows=[['cac','CAC',K.format(m.cac,H.money),['Acquisition cost',K.format(m.spend,H.money)+' ÷ '+K.format(m.customers,H.fmt)],C.blue],['ltv','Estimated LTV',K.format(m.ltv,H.money),['Gross profit over',H.duration(m.months)+' months'],C.teal],['payback','Simple payback',m.payback===null?'Not finite':H.duration(m.payback)+' months',['CAC ÷ monthly','gross profit'],C.amber]];
    rows.forEach((a,i)=>H.part(ctx,S,a[0],'card',(q,h)=>{
      const x=56+i*402;H.panel(ctx,x,173,364,260,a[4],q,h,S.t);
      H.text(ctx,S,'heading',a[1],x+20,231,q,{size:38});
      H.text(ctx,S,'value',a[2],x+20,303,q,{size:42,color:a[4]});
      H.lines(ctx,S,'formula',a[3],x+20,361,q);
    }));
    H.part(ctx,S,'comparison','group',q=>{
      const max=Math.max(m.cac,m.ltv,1),x=240,w=760;
      [['cac-bar','CAC',m.cac,C.blue,471],['ltv-bar','LTV',m.ltv,C.teal,536]].forEach(a=>H.part(ctx,S,a[0],'bar',(r,k)=>{
        H.text(ctx,S,'label',a[1],56,a[4]+32,r);
        H.rect(ctx,x,a[4],w*a[2]/max,38,H.ink(a[3],k),r);
        H.text(ctx,S,'amount',K.format(a[2],H.money),1024,a[4]+32,r,{size:36});
      }));
      H.annotation(ctx,S,'scale','Same dollar scale per acquired customer',240,597,q,H.dim);
    });
    H.note(ctx,S,['Monthly gross profit: '+K.format(m.revenue,H.money)+' × '+K.format(m.margin*100,H.fmt1)+'% = '+K.format(m.monthlyGrossProfit,H.money)+'.','Constant inputs; no overhead or discounting.']);
  });}K.register('startupUnitEconomics',{draw,model});
})();
