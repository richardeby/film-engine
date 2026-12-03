/* [markets] EXPLAIN.marketsDelta.draw(ctx,V,{p,t,alpha,labels,highlight,
   delta:.6,move:1,premium:5}). model(o) -> delta*move local approximation.
   delta in [-1,1], move in [-2,2], premium in [2,20]. Dollars per share.
   Parts: underlying, sensitivity, estimate, link-1, link-2, title, notes.
   Delta is supplied, not calculated by an option-pricing model. t pulses
   sensitivity. Negative delta permits a put-like example; no probability claim. */
(function(){'use strict';const H=window.EXPLAIN.marketsKit,C=window.FLAT.C;
  function model(o={}){
    const delta=H.value(o.delta,.6),move=H.value(o.move,1),premium=H.value(o.premium,5);
    if(!H.valid(delta,-1,1)||!H.valid(move,-2,2)||!H.valid(premium,2,20))return H.bad('Use delta -1..1, move -2..2 and premium 2..20.');
    return {ok:true,delta,move,premium,change:delta*move,estimate:premium+delta*move};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'Delta: sensitivity to the share price','A local estimate, with other pricing inputs held fixed');
    const cards=[['underlying','Share move',H.signed(m.move),'Small change',C.teal],
      ['sensitivity','Given delta',H.num(m.delta),'Change multiplier',C.blue],
      ['estimate','Option move','~ '+H.signed(m.change),'Approximate',C.amber]];
    cards.forEach(([id,title,value,sub,color],i)=>H.part(ctx,S,id,'card',T=>{
      const x=60+i*408;H.panel(ctx,T,x,223,344,285,color);
      H.text(ctx,T,'label',title,x+20,280,{size:36});
      H.text(ctx,T,'value',value,x+172,377,{size:54,align:'center',color:C.amber});
      (id==='sensitivity' ? H.text : H.annotation)(ctx,T,'meaning',sub,x+20,461,{color:C.textDim});
      if(i===1)H.dot(ctx,T,x+315,247,6,C.amber,true);
    }));
    H.arrow(ctx,S,'link-1',[411,354],[452,354]);H.arrow(ctx,S,'link-2',[819,354],[860,354]);
    H.part(ctx,S,'worked','label',T=>H.annotation(ctx,T,'equation','Option: '+H.money(m.premium)+' + ('+H.signed(m.change)+') ~ '+H.money(m.estimate),640,575,{align:'center',size:40}));
    H.footer(ctx,S,['Delta can change; this local estimate is not a forecast.','Hypothetical; fees omitted. No recommendations.']);
  });}
  H.register('marketsDelta',{draw,model});
})();
