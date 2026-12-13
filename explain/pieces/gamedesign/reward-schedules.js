/* EXPLAIN.gamedesignRewardSchedules.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'ratio'|'interval',cursor:0..1}). calculate(mode) returns copied event data.
   Ratio: fixed 3; variable counts 2,4,3,3 (mean 3 in this example only).
   Interval: reward the first action at/after availability; waiting resets on
   reward. Fixed waits 3; variable waits 2,4,3,4. Discrete illustrative time units.
   Parts: fixed/variable own action-N, available-N, name; action owns reward;
   axis,legend,ethics,reader. No stochastic draws, money or retention prediction. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,F=FLAT,C=F.C;
  function calculate(mode='ratio'){
    if(mode!=='interval')return {mode:'ratio',actions:Array.from({length:12},(_,i)=>i+1),fixed:{rewards:[3,6,9,12],available:[]},variable:{rewards:[2,6,9,12],available:[]}};
    const actions=[1,2,4,5,7,8,10,12];
    function schedule(waits){let j=0,next=waits[0];const rewards=[],available=[next];for(const a of actions){if(a>=next){rewards.push(a);next=a+waits[Math.min(++j,waits.length-1)];if(next<=12)available.push(next);}}return {rewards,available};}
    return {mode:'interval',actions,fixed:schedule([3]),variable:schedule([2,4,3,4])};
  }
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    const m=calculate(s.mode),interval=m.mode==='interval',X=n=>445+n*59;
    H.heading(ctx,s,'Reward schedules','Ethics: disclose odds; respect the choice to stop.');
    H.subtitle(ctx,s,interval?'Interval example: first action after a wait':'Ratio example: reward after a number of actions');
    ['fixed','variable'].forEach((id,i)=>H.scope(ctx,s,id,()=>{
      const y=280+i*165,data=m[id];
      H.text(ctx,s,'name',i?'Variable':'Fixed',75,y-10,40);
      (H.text(ctx,s,'detail',interval?(i?'Waits: 2, 4, 3…':'Wait: 3 units'):(i?'Counts: 2, 4, 3, 3':'Every 3 actions'),75,y+37));
      H.line(ctx,s,'baseline',[[445,y],[1160,y]],C.blueLt,2);
      data.available.forEach(a=>H.scope(ctx,s,'available-'+a,(p,h)=>K.paint(ctx,{p},()=>{
        ctx.strokeStyle=F.mixHex(C.tealLt,C.coral,h);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(a),y-36);ctx.lineTo(X(a),y+29);ctx.stroke();
      }),'mark'));
      m.actions.forEach(a=>H.scope(ctx,s,'action-'+a,(p,h)=>{
        K.paint(ctx,{p},()=>K.marker(ctx,{x:X(a),y,rx:7,fill:F.mixHex(C.blueLt,C.coral,h),isolate:false}));
        if(data.rewards.includes(a))H.scope(ctx,s,'reward',(q,k)=>K.paint(ctx,{p:q},()=>{
          ctx.strokeStyle=F.mixHex(C.amber,C.coral,k);ctx.lineWidth=4;ctx.beginPath();ctx.arc(X(a),y,17,0,F.TAU);ctx.stroke();
        }),'mark');
      },'mark'));
    }));
    H.scope(ctx,s,'axis',()=>{
      [0,3,6,9,12].forEach(n=>H.text(ctx,s,'tick-'+n,String(n),X(n),528,36,'center',C.textDim));
      H.text(ctx,s,'name',interval?'Time units →':'Action number →',1160,574,36,'right',C.textDim);
    },'axis');
    H.marker(ctx,s,'reader',X(K.number(s.cursor,{fallback:F.mod(s.t*.12,1),min:0,max:1})*12),164);
    H.text(ctx,s,'legend',interval?'Dot: action   Ring: reward   Tick: available':(H.annotationEnabled(s, 'key-qualification')?'Dot: action   Ring: reward   Example sequences':'Dot: action   Ring: reward'),640,217,36,'center');
    H.annotation(ctx,s,'ethics','Avoid pressure to spend or keep playing.',56,625,36,'left',C.textDim);
    return m;
  });}K.register('gamedesignRewardSchedules',{draw,calculate},{prefix:'gamedesign'});
})();
