/* EXPLAIN.modelsMarginSafety.draw(ctx,V,{p,t,labels,alpha,highlight,
   extra:20,parts,only,except}). extra integer in [0,50]; no silent data clamping.
   measure(extra) returns {capacity:100,planned:70,buffer:30,demand,remaining,
   overrun,extra} or {error}. Both bars use the same 0..120 linear scale.
   Parts: axis, planned/{load,buffer,caption}, actual/{load,overflow,caption},
   capacity, result. Fixed toy capacity, not an engineering safety factor.
   p reveals via alpha; bar lengths remain true. t pulses capacity emphasis. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  function measure(extra=20){
    if(!Number.isInteger(extra)||extra<0||extra>50)return {error:'extra must be an integer from 0 to 50'};
    return {capacity:100,planned:70,buffer:30,extra,demand:70+extra,remaining:Math.max(0,30-extra),overrun:Math.max(0,extra-30)};
  }
  H.register('modelsMarginSafety',(ctx,s)=>{
    const m=measure(s.extra);if(m.error)return H.error(ctx,s,m.error);
    const x=150,k=8;
    H.heading(ctx,s,'Margin of safety','Toy capacity: 100 units; plan to use 70.');
    H.group(ctx,'axis','axis',()=>{
      H.paint(ctx,s,'line','axis',(q,hi)=>{if(q)H.line(ctx,[[x,552],[x+120*k,552]],hi?C.coral:C.blueLt,3);});
      [0,50,100,120].forEach(v=>{
        H.paint(ctx,s,'tick-'+v,'mark',(q,hi)=>{if(q)H.line(ctx,[[x+v*k,546],[x+v*k,562]],hi?C.coral:C.blueLt,3);});
        H.text(ctx,s,'label-'+v,String(v),x+v*k,602,{align:'center'});
      });
    });
    H.group(ctx,'planned','bar',()=>{
      H.text(ctx,s,'caption','Plan: 70 used + 30 buffer',150,202);
      H.paint(ctx,s,'load','bar',(q,hi)=>{if(q){ctx.fillStyle=hi?C.coral:C.teal;ctx.fillRect(x,235,70*k,65);}});
      H.paint(ctx,s,'buffer','bar',(q,hi)=>{if(q){ctx.fillStyle=FLAT.rgba(hi?C.coral:C.amber,.35);ctx.fillRect(x+70*k,235,30*k,65);}});
    });
    H.group(ctx,'actual','bar',()=>{
      H.text(ctx,s,'caption','Demand: 70 + '+m.extra+' = '+m.demand,150,375);
      H.paint(ctx,s,'load','bar',(q,hi)=>{if(q){ctx.fillStyle=hi?C.coral:C.blue;ctx.fillRect(x,405,Math.min(m.demand,100)*k,65);}});
      H.paint(ctx,s,'overflow','bar',(q,hi)=>{if(q&&m.overrun){ctx.fillStyle=hi?C.amber:C.coral;ctx.fillRect(x+100*k,405,m.overrun*k,65);}});
    });
    H.group(ctx,'capacity','mark',()=>{
      H.paint(ctx,s,'line','mark',(q,hi)=>{if(q)H.line(ctx,[[x+100*k,218],[x+100*k,490]],hi?C.coral:C.amber,4+.5*Math.sin(s.t*2),[8,7]);});
      H.text(ctx,s,'caption','Capacity 100',950,177,{align:'center',color:C.amber});
    });
    H.annotation(ctx,s,'result',m.overrun?'Over capacity by '+m.overrun:'Buffer left: '+m.remaining,640,520,{align:'center',color:m.overrun?C.coral:C.amberCore});
    H.note(ctx,s,'Heuristic: allow room for error and variation.\nA buffer can be exhausted; this is not a safety standard.');
    return m;
  },{measure});
})();
