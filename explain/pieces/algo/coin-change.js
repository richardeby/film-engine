/* EXPLAIN.algoCoinChange.draw(ctx,V,{p,t,step,labels,alpha,highlight,
   coins:[1,3,4],amount:6}). .make({coins,amount}) -> trace,greedy,optimal.
   Unlimited coins, 1..4 unique integer denominations 1..9, target 0..12.
   Greedy repeatedly takes the largest coin that fits; exact DP supplies a
   minimum-count witness or unreachable. One event per greedy choice then
   an explicit comparison. Coin area is symbolic. Parts: greedy/optimal >
   coin-0 > label; denominations, remainder, verdict. No universal success claim. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const src=o.coins===undefined?[1,3,4]:o.coins,amount=o.amount===undefined?6:o.amount;
    if(!H.ints(src,1,9,1,4)||new Set(src).size!==src.length)return {error:'Use 1–4 distinct integer coin values from 1 to 9.'};
    if(!Number.isInteger(amount)||amount<0||amount>12)return {error:'Amount must be an integer from 0 to 12.'};
    const coins=src.slice().sort((a,b)=>b-a),greedy=[],trace=[];let remainder=amount;
    const snap=action=>trace.push({action,remainder,greedy:greedy.slice(),compare:false});snap('Start with '+amount);
    while(remainder>0){const c=coins.find(c=>c<=remainder);if(c===undefined)break;greedy.push(c);remainder-=c;snap('Choose '+c+'; remaining '+remainder);}
    const dp=Array(amount+1).fill(Infinity),prev=Array(amount+1).fill(null);dp[0]=0;
    for(let a=1;a<=amount;a++)for(const c of coins)if(c<=a&&dp[a-c]+1<dp[a]){dp[a]=dp[a-c]+1;prev[a]=c;}
    const optimal=[];if(Number.isFinite(dp[amount]))for(let a=amount;a>0;a-=prev[a])optimal.push(prev[a]);
    const reachable=Number.isFinite(dp[amount]),success=remainder===0;
    const verdict=!reachable?'No exact change exists.':!success?'Greedy gets stuck; exact change exists.':greedy.length>optimal.length?'Greedy uses more coins.':'Greedy matches the minimum here.';
    trace.push({action:verdict,remainder,greedy:greedy.slice(),compare:true});
    return {coins,amount,trace,greedy,optimal,reachable,success,count:dp[amount]};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Greedy coin change','Choose the largest coin that fits the remaining amount.');
      H.text(ctx,o,'denominations','Coins: '+m.coins.join(', ')+'     Target: '+m.amount,48,176);
      function row(id,title,coins,y,color,known=true){K.scope(ctx,{id},()=>{
        H.text(ctx,o,'heading',title,48,y-66);
        coins.forEach((v,i)=>H.node(ctx,o,'coin-'+i,89+(i%12)*99,y,v,color,false,35));
        H.text(ctx,o,'count',known?'Coins used: '+coins.length:s.compare?'No exact solution':'Awaiting comparison',48,y+69);
      });}
      row('greedy','Greedy choices',s.greedy,292,C.teal);
      row('optimal','Minimum-count solution',s.compare?m.optimal:[],477,C.blue,s.compare&&m.reachable);
      if(!s.compare)H.text(ctx,o,'waiting','Compare after greedy finishes.',430,489,{color:C.textDim});
      else if(!m.reachable)H.text(ctx,o,'unreachable','No exact solution',430,489,{color:C.coral});
      (H.annotationEnabled(o, "remaining-summary") ? H.text(ctx,o,'remainder','Remaining: '+s.remainder,710,361) : undefined);
      H.annotation(ctx,o,'verdict',s.action,48,619,{color:C.amberCore});
      H.note(ctx,o,'Unlimited supply; the minimum is checked by an exact solver.');
    });
  }
  K.register('algoCoinChange',{make,draw});
})();
