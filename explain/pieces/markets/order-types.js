/* [markets] EXPLAIN.marketsOrderTypes.draw(ctx,V,{p,t,alpha,labels,
   highlight:'market'|'limit'|'stop', phase:'waiting'|'gap' (default waiting)}).
   model(o) -> fixed, internally consistent BUY examples; gap is a discrete
   next snapshot, never replayed fills. Stop means stop-MARKET, not stop-limit.
   Parts market/definition|example|result, limit/..., stop/..., title, notes.
   No configurable prices or execution engine. t animates attention only. */
(function(){'use strict';const H=window.EXPLAIN.marketsKit,C=window.FLAT.C;
  function model(o={}){
    const phase=H.value(o.phase,'waiting');if(!['waiting','gap'].includes(phase))return H.bad('Phase must be waiting or gap.');
    const gap=phase==='gap';
    return {ok:true,phase,ask:gap?53:50.1,triggered:gap,fill:gap?53:50.1,limit:50,stop:52,
      cards:[
        {id:'market',name:'Market buy',definition:['Seek available','sell prices now.'],example:['No price cap.'],result:['Toy fill: '+(gap?'$53':'$50.10')]},
        {id:'limit',name:'Limit buy',definition:['Pay $50 or less.'],example:['Best ask: '+(gap?'$53':'$50.10')],result:['No fill here.']},
        {id:'stop',name:'Stop buy',definition:['Trigger at $52;','then market buy.'],example:[gap?'Gap to $53.':'Last trade: $51.'],result:gap?['Triggered.','Toy fill: $53.']:['Not triggered.']}
      ]};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'Market, limit & stop orders',m.phase==='gap'?'Buy examples: a gap can skip the stop price':'Buy examples: assume enough visible shares');
    m.cards.forEach((v,i)=>H.part(ctx,S,v.id,'card',T=>{
      const x=60+i*398;H.panel(ctx,T,x,164,364,426,[C.teal,C.blue,C.amber][i]);
      H.text(ctx,T,'name',v.name,x+22,219,{size:40});
      H.part(ctx,T,'definition','group',U=>v.definition.forEach((s,k)=>H.text(ctx,U,'line-'+k,s,x+22,291+k*47)));
      H.part(ctx,T,'example','group',U=>v.example.forEach((s,k)=>H.text(ctx,U,'line-'+k,s,x+22,420+k*47,{color:C.textDim})));
      H.part(ctx,T,'result','group',U=>{
        v.result.forEach((s,k)=>H.text(ctx,U,'line-'+k,s,x+22,505+k*45,{color:C.amber}));
        H.dot(ctx,U,x+328,563,6,C.amber,true);
      });
    }));
    H.footer(ctx,S,['Market price is uncertain; limit orders may never fill.','Stop triggers vary; $52 is not a guaranteed fill price.']);
  });}
  H.register('marketsOrderTypes',{draw,model});
})();
