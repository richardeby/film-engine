/* [markets] EXPLAIN.marketsTheta.draw(ctx,V,{p,t,alpha,labels,highlight,
   theta:-.05,days:1,premium:5}). model(o): local elapsed-day estimate
   premium + theta*days. theta [-.5,0], days [0,3], premium [2,20].
   Parts: clock, premium/before|after, estimate, title, notes. t moves only
   the decorative clock hand; days is explicit, never wall-clock time.
   A negative-theta long-option example, not a universal sign or decay curve.
   No claim that all options lose value every day or decay linearly to zero. */
(function(){'use strict';const H=window.EXPLAIN.marketsKit,F=window.FLAT,C=F.C;
  function model(o={}){
    const theta=H.value(o.theta,-.05),days=H.value(o.days,1),premium=H.value(o.premium,5);
    if(!H.valid(theta,-.5,0)||!H.valid(days,0,3)||!H.valid(premium,2,20))return H.bad('Use theta -0.5..0, days 0..3 and premium 2..20.');
    return {ok:true,theta,days,premium,change:theta*days,estimate:premium+theta*days};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'Theta: sensitivity to passing time','Local dollars per elapsed day; other inputs held fixed');
    H.part(ctx,S,'clock','group',T=>{
      H.paint(ctx,T,()=>{ctx.strokeStyle=H.color(T,C.blueLt);ctx.lineWidth=5;ctx.beginPath();ctx.arc(240,331,98,0,F.TAU);ctx.stroke();});
      H.part(ctx,T,'hand','mark',U=>{const a=U.t*.25-Math.PI/2;H.line(ctx,U,[[240,331],[240+64*Math.cos(a),331+64*Math.sin(a)]],C.amber,5);});
      H.text(ctx,T,'elapsed',H.num(m.days)+' day'+(m.days===1?'':'s'),240,492,{align:'center',size:42});
      H.annotation(ctx,T,'caption','Elapsed time',240,550,{align:'center',color:C.textDim});
    });
    H.part(ctx,S,'premium','group',T=>{
      [['before','Before',m.premium,470],['after','Local estimate',m.estimate,870]].forEach(([id,label,value,x])=>H.part(ctx,T,id,'card',U=>{
        H.panel(ctx,U,x,219,350,234,id==='before'?C.teal:C.blue);
        H.text(ctx,U,'label',label,x+24,279);H.text(ctx,U,'value',H.money(value),x+175,377,{size:58,align:'center',color:C.amber});
      }));
    });
    H.part(ctx,S,'estimate','label',T=>{
      H.annotation(ctx,T,'theta','Given theta: '+H.signed(m.theta)+' / day',480,517,{size:40});
      H.annotation(ctx,T,'change','Estimated change: '+H.signed(m.change),480,573,{size:40,color:C.amber});
    });
    H.footer(ctx,S,['Example of negative theta; its size and sign can vary.','No fixed daily decay rule. Hypothetical; no advice.']);
  });}
  H.register('marketsTheta',{draw,model});
})();
