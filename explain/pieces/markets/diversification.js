/* [markets] EXPLAIN.marketsDiversification.draw(ctx,V,{p,t,alpha,labels,
   highlight,scenario:'mixed'|'shared' (default mixed),weights:[.25,.25,.25,.25]}).
   model(o) -> hypothetical one-period returns and weighted portfolio return.
   Four nonnegative weights must sum to 1. mixed=[-.4,0,.1,.1]; shared=-.2 all.
   Parts: basket/holding-A..D (bar + row), result, title, notes.
   Linked companions: econ2 EXPLAIN.market mode:index and EXPLAIN.savings;
   econ EXPLAIN.businessCycle. No runtime dependency or claim about index safety.
   t pulses attention, not random returns. No variance/efficient-frontier model. */
(function(){'use strict';
const H=window.EXPLAIN.marketsKit,C=window.FLAT.C, K=EXPLAIN.kit;
  function model(o={}){
    const scenario=H.value(o.scenario,'mixed'),weights=H.value(o.weights,[.25,.25,.25,.25]);
    if(!['mixed','shared'].includes(scenario)||!Array.isArray(weights)||weights.length!==4||!weights.every(w=>H.valid(w,0,1))||Math.abs(weights.reduce((a,b)=>a+b,0)-1)>1e-9)return H.bad('Use mixed/shared and four weights summing to 1.');
    const returns=scenario==='mixed'?[-.4,0,.1,.1]:[-.2,-.2,-.2,-.2];
    return {ok:true,scenario,weights:weights.slice(),returns,portfolio:weights.reduce((sum,w,i)=>sum+w*returns[i],0)};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,(S,m)=>{
    
    H.header(ctx,S,'Diversification: spread company exposure','Hypothetical one-period returns; weights set at the start');
    H.part(ctx,S,'basket','group',T=>{
      H.panel(ctx,T,60,168,720,420,C.teal);
      H.text(ctx,T,'heading','Holding',88,224);H.text(ctx,T,'weight-heading','Weight',400,224);H.text(ctx,T,'return-heading','Return',746,224,{align:'right'});
      let left=88;
      m.weights.forEach((w,i)=>H.part(ctx,T,'holding-'+String.fromCharCode(65+i),'group',U=>{
        const x=left;left+=664*w;const colors=[C.teal,C.blue,C.tealDk,C.dusk],y=282+i*66;
        H.part(ctx,U,'allocation','bar',A=>H.rect(ctx,A,x,540,664*w,22,colors[i],0));
        H.text(ctx,U,'name','Company '+String.fromCharCode(65+i),88,y);
        H.text(ctx,U,'weight',K.format(w,H.percent),400,y);
        H.text(ctx,U,'return',(m.returns[i]>0?'+':'')+K.format(m.returns[i],H.percent),746,y,{align:'right',color:m.returns[i]<0?C.coral:C.tealLt});
      }));
    });
    H.part(ctx,S,'result','card',T=>{
      H.panel(ctx,T,825,168,395,420,C.blue);
      H.text(ctx,T,'heading','Portfolio return',850,224,{size:38});
      H.text(ctx,T,'value',K.format(m.portfolio,H.percent),1022,335,{size:68,align:'center',color:C.amber});
      H.text(ctx,T,'method','Weighted average',850,404);
      H.text(ctx,T,'comparison','Only A: '+K.format(m.returns[0],H.percent),850,473,H.dim);
      H.text(ctx,T,'case',m.scenario==='mixed'?'Mixed outcomes':'Shared decline',850,545,H.dim);
      H.dot(ctx,T,1187,191,6,C.amber,true);
    });
    H.footer(ctx,S,['Spreading holdings can reduce company-specific exposure.','Shared market risk remains. No guarantee against losses.']);
  },model);}
  K.register('marketsDiversification',{draw,model});
})();
