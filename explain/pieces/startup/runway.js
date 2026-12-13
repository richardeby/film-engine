/* EXPLAIN.startupRunway.draw(ctx,V,{p,t,alpha,labels,highlight,
   cash:120000,monthlyOutflow:30000,monthlyInflow:20000,month:0,
   parts,only,except}); model(o) returns burn, runway, horizon, balance.
   cash 0..1e7; monthly flows 0..1e6; month >=0, clamped to chart horizon.
   Net burn=outflow-inflow. Positive burn: runway=cash/net burn (months).
   Nonpositive burn: runway:null, no finite depletion under constant flows.
   Chart horizon=min(24,runway) when positive; 12 months otherwise, at least 1.
   Straight cash line with no financing; balance clamps at zero, not debt.
   Parts: cash-curve, axes, current, inputs, burn, runway, title, note. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit, K=E.kit;
  function model(o={}){
    const cash=H.value(o,'cash',120000),outflow=H.value(o,'monthlyOutflow',30000),inflow=H.value(o,'monthlyInflow',20000),at=H.value(o,'month',0);
    if(!H.valid(cash,0,1e7)||!H.valid(outflow,0,1e6)||!H.valid(inflow,0,1e6)||!H.valid(at,0,1e6))return H.bad(['Cash: $0–$10 million; monthly flows: $0–$1 million.','Month must be nonnegative.']);
    const burn=outflow-inflow,runway=burn>0?cash/burn:null,horizon=runway===null?12:Math.max(1,Math.min(24,runway)),month=Math.min(at,horizon),balance=Math.max(0,cash-burn*month);
    if(runway!==null&&!Number.isFinite(runway))return H.bad('Inputs exceed finite numeric precision.');
    return {ok:true,cash,outflow,inflow,burn,runway,horizon,month,balance};
  }
  function draw(ctx,V,o={}){const m=model(o);H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Runway and burn','Cash projection · Constant monthly flows · USD');
    if(!m.ok)return H.error(ctx,S,m.error);
    const x=158,y=220,w=590,height=300,max=Math.max(1,m.cash,m.cash-m.burn*m.horizon),X=v=>x+w*v/m.horizon,Y=v=>y+height-height*v/max;
    H.part(ctx,S,'axes','axis',q=>{
      H.line(ctx,[[x,y],[x,y+height],[x+w,y+height]],C.blueLt,q,2);
      [0,.5,1].forEach((f,i)=>{
        H.line(ctx,[[x,Y(max*f)],[x+w,Y(max*f)]],C.dusk,q,1);
        H.text(ctx,S,'cash-tick-'+i,K.format(max*f/1000,H.fmt1),x-16,Y(max*f)+12,q,{align:'right'});
        H.text(ctx,S,'month-tick-'+i,K.format(m.horizon*f,H.fmt1),X(m.horizon*f),568,q,{align:'center'});
      });
      H.text(ctx,S,'cash-unit','Cash ($000)',56,182,q);
      H.text(ctx,S,'month-unit','Months from now',420,611,q,{align:'center'});
    });
    H.part(ctx,S,'cash-curve','edge',(q,h)=>{
      const points=[[X(0),Y(m.cash)]];
      if(m.runway!==null&&m.runway<m.horizon)points.push([X(m.runway),Y(0)]);
      points.push([X(m.horizon),Y(Math.max(0,m.cash-m.burn*m.horizon))]);
      H.line(ctx,points,H.ink(C.tealLt,h),q,5);
    });
    H.part(ctx,S,'current','mark',(q,h)=>{
      H.dot(ctx,X(m.month),Y(m.balance),8+Math.sin(S.t*2)*1.2,H.ink(C.amber,h),q);
      H.text(ctx,S,'balance','At month '+K.format(m.month,H.fmt1)+': '+K.format(m.balance,H.money),56,674,q);
    });
    const rows=[['inputs',165,174,'Monthly cash flows',['Out: '+K.format(m.outflow,H.money),'In: '+K.format(m.inflow,H.money)],C.blue],['burn',355,108,'Net burn', [K.format(m.burn,H.money)+' / month'],C.coral],['runway',481,108,'Runway',[m.runway===null?'No finite depletion':H.duration(m.runway)+' months'],C.teal]];
    rows.forEach(a=>H.part(ctx,S,a[0],'card',(q,h)=>{
      H.panel(ctx,806,a[1],418,a[2],a[5],q,h,S.t);
      H.text(ctx,S,'heading',a[3],828,a[1]+49,q,{size:38});
      H.lines(ctx,S,'detail',a[4],828,a[1]+95,q,{size:36});
    }));
    (S.labels !== false && H.part(ctx,S,'note','legend',q=>H.lines(ctx,S,'scope',['Constant flows;','no new funding.'],806,638,q,{size:36,color:C.textDim})));
  });}K.register('startupRunway',{draw,model});
})();
