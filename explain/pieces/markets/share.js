/* [markets] EXPLAIN.marketsShare.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   highlight:'company'|'holding'|'ownership', totalShares:20,held:4}).
   model(o) -> {ok,totalShares,held,fraction}. 1..40 equal whole shares.
   Parts: company/share-1..N, holding, ownership, title, notes (labels children).
   Linked teaching companion: econ2 EXPLAIN.market mode:'shares' or 'index'.
   No runtime dependency on econ2. Equal tiles encode shares, not physical assets. */
(function(){'use strict';const E=window.EXPLAIN,H=E.marketsKit,C=window.FLAT.C;
  function model(o={}){
    const totalShares=H.value(o.totalShares,20),held=H.value(o.held,4);
    if(!Number.isInteger(totalShares)||!H.valid(totalShares,1,40)||!Number.isInteger(held)||!H.valid(held,0,totalShares))return H.bad('Use 1..40 whole shares; held must fit the total.');
    return {ok:true,totalShares,held,fraction:held/totalShares};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'What is a share?','One equal unit of ownership in this example company');
    H.part(ctx,S,'company','group',T=>{
      H.panel(ctx,T,60,169,650,422,C.teal);
      H.text(ctx,T,'caption','Company: '+m.totalShares+' shares total',90,222);
      const cols=5,rows=Math.ceil(m.totalShares/cols),step=Math.min(64,292/rows),tile=Math.min(49,step-8);
      for(let i=0;i<m.totalShares;i++)H.part(ctx,T,'share-'+(i+1),'cell',U=>{
        H.rect(ctx,U,110+(i%cols)*112,251+Math.floor(i/cols)*step,80,tile,i<m.held?C.amber:C.teal,8);
      });
      H.annotation(ctx,T,'tile-key','Each tile = 1 equal share',90,563,{color:C.textDim});
    });
    H.part(ctx,S,'holding','card',T=>{
      H.panel(ctx,T,770,169,450,177,C.amber);
      H.text(ctx,T,'label','Your holding',800,222);
      H.text(ctx,T,'value',m.held+' of '+m.totalShares+' shares',800,294,{size:42,color:C.amber});
    });
    H.part(ctx,S,'ownership','card',T=>{
      H.panel(ctx,T,770,376,450,215,C.blue);
      H.text(ctx,T,'label','Ownership fraction',800,429);
      H.text(ctx,T,'equation',m.held+' / '+m.totalShares+' = '+H.pct(m.fraction),800,493,{size:42,color:C.tealLt});
      H.annotation(ctx,T,'rights','Rights vary by class.',800,553,{color:C.textDim});
      H.dot(ctx,T,1180,402,6,C.amber,true);
    });
    H.footer(ctx,S,['You own shares, not a specific room or machine.','Hypothetical equal shares; dividends are not guaranteed.']);
  });}
  H.register('marketsShare',{draw,model});
})();
