/* EXPLAIN.dreamsHypnogram.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,
   highlight,animate=true,minutes}) — an INVENTED 450-minute adult night.
   Five idealized 90-minute cycles; stage heights are categorical, not depth.
   minutes=0..450 fixes cursor; otherwise t scans the example in 30 s.
   Parts: axes/{stage-*,minute-*,time-label}, cycle-1..5/{segment-*,label},
   cursor, pattern, cycle-note, category-note. No other pack dependency.
   schedule (frozen rows), totalMinutes and at(minute) expose this same example. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  const schedule=Object.freeze([[0,'N1'],[5,'N2'],[20,'N3'],[55,'N2'],[80,'REM'],
    [90,'N2'],[108,'N3'],[137,'N2'],[165,'REM'],[180,'N2'],[200,'N3'],[215,'N2'],[250,'REM'],
    [270,'W'],[274,'N2'],[335,'REM'],[360,'N2'],[420,'REM'],[450,'W']].map(r=>Object.freeze(r)));
  const levels={W:195,REM:255,N1:315,N2:375,N3:435},colors={W:C.textDim,REM:C.amber,N1:C.tealLt,N2:C.teal,N3:C.blueLt};
  const x=m=>200+m*1000/450;
  function at(minute){const m=F.clamp(H.num(minute),0,450);let s='N1';for(const r of schedule)if(r[0]<=m)s=r[1];return s;}
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    H.annotation(ctx,'pattern','More N3 early; longer REM episodes late',640,132,o,{align:'center',color:C.textDim});
    H.part(ctx,'axes','axis',o,()=>{
      for(const stage of ['W','REM','N1','N2','N3'])H.part(ctx,'stage-'+stage,'axis',o,q=>{
        H.line(ctx,[[200,levels[stage]],[1200,levels[stage]]],F.rgba(C.blueLt,.18),2,q);
        H.text(ctx,'label',stage==='W'?'Wake':stage,165,levels[stage]+12,o,{align:'right',color:colors[stage]});
      });
      for(let i=0;i<=5;i++)H.part(ctx,'minute-'+i*90,'axis',o,q=>{
        H.line(ctx,[[x(i*90),461],[x(i*90),472]],C.textDim,2,q);
        H.text(ctx,'label',String(i*90),x(i*90),511,o,{align:'center'});
      });
      H.text(ctx,'time-label','Minutes since sleep onset',700,556,o,{align:'center'});
    });
    for(let c=0;c<5;c++)H.part(ctx,'cycle-'+(c+1),'group',o,()=>{
      schedule.slice(0,-1).forEach((r,i)=>{if(Math.floor(r[0]/90)!==c)return;
        H.part(ctx,'segment-'+r[0]+'-'+r[1],'region',o,q=>{
          const next=schedule[i+1],col=H.color(o,r[1],colors[r[1]]);
          H.line(ctx,[[x(r[0]),levels[r[1]]],[x(next[0]),levels[r[1]]]],col,8,q);
          H.line(ctx,[[x(next[0]),levels[r[1]]],[x(next[0]),levels[next[1]]]],col,4,q);
        },c,5);
      });
      H.text(ctx,'label','Cycle '+(c+1),x(c*90+45),602,o,{align:'center',color:C.textDim});
    });
    H.part(ctx,'cursor','mark',o,q=>{
      const m=F.clamp(H.num(o.minutes,F.mod(H.time(o),30)*15),0,450);
      H.line(ctx,[[x(m),178],[x(m),450]],F.rgba(H.color(o,'cursor',C.text),.45),2,q,[5,7]);
      H.oval(ctx,x(m),levels[at(m)],8,8,H.color(o,'cursor',C.text),q);
    });
    H.annotation(ctx,'cycle-note','Illustrative ~90-min cycles; real cycle lengths vary.',640,650,o,{align:'center'});
    H.annotation(ctx,'category-note','Stage heights are categories, not a depth scale.',640,695,o,{align:'center',color:C.textDim});
  });}
  K.register('dreamsHypnogram',{draw,schedule,totalMinutes:450,at});
})();
