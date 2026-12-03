/* [markets] EXPLAIN.marketsOrderBook.draw(ctx,V,{p,t,alpha,labels,highlight,
   bids:[{price:49.9,size:80},{price:49.8,size:120},{price:49.7,size:200}],
   asks:[{price:50.1,size:60},{price:50.2,size:140},{price:50.3,size:220}] }).
   model(o): validates 1..3 distinct price levels on each side, sorts copies,
   returns bestBid,bestAsk,spread. No crossed/locked books or order matching.
   Parts: bids/level-<price>, asks/level-<price>, spread, exchange, title, notes.
   Aggregated visible quantities at one toy venue; t pulses its matching symbol. */
(function(){'use strict';const E=window.EXPLAIN,H=E.marketsKit,C=window.FLAT.C;
  function model(o={}){
    const bids=H.value(o.bids,[{price:49.9,size:80},{price:49.8,size:120},{price:49.7,size:200}]);
    const asks=H.value(o.asks,[{price:50.1,size:60},{price:50.2,size:140},{price:50.3,size:220}]);
    const good=a=>Array.isArray(a)&&a.length>0&&a.length<=3&&a.every(v=>v&&H.valid(v.price,.01,999)&&Number.isInteger(v.size)&&H.valid(v.size,1,9999))&&new Set(a.map(v=>v.price)).size===a.length;
    if(!good(bids)||!good(asks))return H.bad('Each side needs 1..3 unique prices and whole sizes.');
    const b=bids.map(v=>({...v})).sort((a,b)=>b.price-a.price),a=asks.map(v=>({...v})).sort((a,b)=>a.price-b.price);
    if(b[0].price>=a[0].price)return H.bad('Use an uncrossed book: best bid below best ask.');
    return {ok:true,bids:b,asks:a,bestBid:b[0].price,bestAsk:a[0].price,spread:a[0].price-b[0].price};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'An exchange & its order book','Hypothetical visible orders at one venue');
    ['bids','asks'].forEach((side,j)=>H.part(ctx,S,side,'group',T=>{
      const x=j?745:60,color=j?C.blue:C.teal;
      H.panel(ctx,T,x,162,475,348,color);
      H.text(ctx,T,'heading',j?'Asks: offers to sell':'Bids: offers to buy',x+22,210,{size:38});
      H.text(ctx,T,'price-heading','Price',x+28,266,{color:C.textDim});
      H.text(ctx,T,'size-heading','Shares',x+446,266,{align:'right',color:C.textDim});
      m[side].forEach((v,i)=>H.part(ctx,T,'level-'+String(v.price),'row',U=>{
        const y=290+i*70;H.rect(ctx,U,x+18,y,439,56,i===0?color:C.indigo,9);
        H.text(ctx,U,'price',H.money(v.price),x+30,y+41);
        H.text(ctx,U,'size',H.num(v.size,0),x+446,y+41,{align:'right'});
      }));
    }));
    H.part(ctx,S,'exchange','node',T=>{
      H.rect(ctx,T,558,284,164,116,C.indigo);
      H.text(ctx,T,'label','Match',640,334,{align:'center'});H.dot(ctx,T,640,372,8,C.amber,true);
    });
    H.arrow(ctx,S,'bid-to-match',[536,342],[550,342],C.tealLt);
    H.arrow(ctx,S,'ask-to-match',[740,342],[730,342],C.blueLt);
    H.part(ctx,S,'spread','card',T=>{
      H.panel(ctx,T,200,535,880,66,C.amber);
      H.text(ctx,T,'equation','Spread = '+H.money(m.bestAsk)+' - '+H.money(m.bestBid)+' = '+H.money(m.spread),640,581,{align:'center',size:38,color:C.amber});
    });
    H.footer(ctx,S,['Best bid = highest bid. Best ask = lowest ask.','Snapshot; hidden orders and other venues omitted.']);
  });}
  H.register('marketsOrderBook',{draw,model});
})();
