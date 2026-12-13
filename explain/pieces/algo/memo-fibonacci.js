/* EXPLAIN.algoMemoFib.draw(ctx,V,{p,t,step,labels,alpha,highlight,n:6}).
   .make({n}) -> {trace,result}; integer n in 0..6, F(0)=0,F(1)=1.
   Top-down memoization: cache bases prefilled, each other value computed once.
   Snapshots include calls, cache hits, stores and returns; no recursive tree
   is silently collapsed. Parts: stack > call-<depth>, cache > fib-<n>, formula,
   status, counters. Unknown cache entries are '?', not zero. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const n=o.n===undefined?6:o.n;if(!Number.isInteger(n)||n<0||n>6)return {error:'n must be an integer from 0 to 6.'};
    const cache={0:0,1:1},stack=[],trace=[];let calls=0,hits=0,stores=0;
    const snap=(action,active=null)=>trace.push({action,active,cache:{...cache},stack:stack.slice(),calls,hits,stores});
    snap('Base values are already cached.');
    function fib(k){stack.push(k);calls++;snap('Call F('+k+')',k);let value;
      if(cache[k]!==undefined){hits++;value=cache[k];snap('Cache hit: F('+k+') = '+value,k);}
      else {const a=fib(k-1),b=fib(k-2);value=a+b;cache[k]=value;stores++;snap('Store F('+k+'): '+a+' + '+b+' = '+value,k);}
      stack.pop();snap('Return '+value+' from F('+k+')',k);return value;
    }
    const result=fib(n);snap('F('+n+') = '+result+'; finished.',n);return {n,trace,result};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Memoised Fibonacci','Save each computed value; reuse it on later calls.');
      K.scope(ctx,{id:'stack'},()=>{
        H.text(ctx,o,'heading','Call stack ↓ top',60,183);
        s.stack.forEach((n,i)=>H.card(ctx,o,'call-'+i,235,232+i*54,300,46,['F('+n+')'],C.tealDk,i===s.stack.length-1));
        if(!s.stack.length)H.text(ctx,o,'empty','empty',85,250,{color:C.textDim});
      });
      K.scope(ctx,{id:'cache'},()=>{
        H.text(ctx,o,'heading','Cache',500,183);
        for(let k=0;k<=Math.max(1,m.n);k++)H.card(ctx,o,'fib-'+k,548+k*96,276,88,112,['F('+k+')',s.cache[k]===undefined?'?':s.cache[k]],s.cache[k]===undefined?C.navy:C.blue,s.active===k);
      });
      K.scope(ctx,{id:'formula'},()=>{
        H.text(ctx,o,'recurrence','F(n) = F(n−1) + F(n−2)',500,412);
        H.text(ctx,o,'bases','F(0) = 0     F(1) = 1',500,466,{color:C.tealLt});
        H.annotation(ctx,o,'scope','Recurrence applies for n ≥ 2.',500,520,{color:C.textDim});
      });
      H.annotation(ctx,o,'status',s.action,48,598,{color:C.amberCore});
      (H.annotationEnabled(o, "counters") ? H.text(ctx,o,'counters','Calls: '+s.calls+'   Cache hits: '+s.hits+'   Stores: '+s.stores,48,642) : undefined);
      H.note(ctx,o,'Top-down recursion; prefilled bases are not counted as stores.');
    });
  }
  K.register('algoMemoFib',{make,draw});
})();
