/* Two copies of an invented workplace example, one setting changed.
   Shared comparison clock extends both charts; all units are illustrative.
   AI evidence and limits: ledger G001-G014. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const L=140,R=860,HEIGHT=170;
  // Authored example values, not observations or a fitted reward-model curve.
  // The shared comparison alone advances their common effort coordinate.
  const value=(q,target,score=false)=>{
    const t=.6+12.4*q,base=10+60*q;
    if(score)return base+2+(target?24*F.seg(t,4,13):0);
    if(!target||t<=4)return base;
    return 10+60*(4-.6)/12.4+17*F.seg(t,4,7.5)+1.5*F.seg(t,7.5,9)-13*Math.pow(F.seg(t,9,13),1.4);
  };
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    H.title(ctx,o,'When a number becomes the target');
    const stage=t<4?'1. Both start the same: score tracks the goal':t<7.5?
      '2. B pushes on the score itself':t<11?'3. B\'s score rises; its goal levels off':t<13?
      '4. The score no longer measures the goal':'A gap opens only where the score is the target';
    const short=t<4?'1. Score tracks the goal in both':t<7.5?'2. B pushes on the score':t<11?
      '3. B\'s score rises; its goal stalls':t<13?'4. Score and goal have split':'Only the target copy opens a gap';
    ctx.save();ctx.font=F.font(36,500);
    const stageName=ctx.measureText(stage).width<=1152?stage:short;
    const note='Invented example; the pattern is from Gao et al., 2022.';
    const noteName=ctx.measureText(note).width<=1152?note:'Invented example; Gao et al., 2022.';
    ctx.restore();
    H.stage(ctx,o,stageName);
    H.part(ctx,o,'example','label',hot=>H.text(ctx,'example: an AI helper scored on ratings',1216,166,{align:'right',color:hot||C.textDim}));
    H.part(ctx,o,'units','label',hot=>H.text(ctx,'example units',1216,202,{align:'right',color:hot||C.textDim}));
    M.comparison(ctx,t,{start:.6,end:13,steps:1000,ease:'linear',
      setting:{label:'role of the score',values:['watched','target']},
      sample:(step,setting)=>value(step/1000,setting==='target'),
      drawCopy(c,s){
        const target=s.settingValue==='target',id=target?'b':'a',dy=target?220:0,top=202+dy;
        const q=s.year/1000,end=F.lerp(L+24,R,q),goal=s.value,score=value(q,target,true);
        const sy=top+HEIGHT*(1-score/100),gy=top+HEIGHT*(1-goal/100);
        const setting=target?'B: the score is the target':'A: the score is watched';
        c.save();c.font=F.font(36,500);
        const settingName=c.measureText(setting).width<=640?setting:(target?'B: score targeted':'A: score watched');
        c.restore();
        H.part(c,o,id+'-setting','label',hot=>H.text(c,settingName,64,214+dy-(target?2:0),{color:hot||C.text}));
        H.part(c,o,id+'-axes','axes',hot=>{
          K.path(c,{points:[[L,top+24],[L,top+HEIGHT+24],[R,top+HEIGHT+24]],stroke:hot||C.textDim,width:2});
        });
        // A short, fully present opening stub grows into a history on the same axes.
        const points=which=>Array.from({length:121},(_,i)=>{
          const u=q*i/120;
          return [F.lerp(L,end,i/120),top+HEIGHT*(1-value(u,target,which)/100)];
        });
        const scores=points(true),goals=points(false);
        if(target)H.part(c,o,'gap','band',hot=>K.path(c,{
          points:[...scores,...goals.slice().reverse()],closed:true,
          fill:hot||H.mix(C.navy,C.coral,F.seg(.6+12.4*q,4,7.5)),stroke:null}));
        H.part(c,o,id+'-score','line',hot=>K.path(c,{points:scores,stroke:hot||C.blueLt,width:6}));
        H.part(c,o,id+'-goal','line',hot=>K.path(c,{points:goals,stroke:hot||C.tealLt,width:6,dash:[12,9]}));
        const scoreLabelY=Math.max(top+36,sy-18),goalLabelY=Math.max(gy+24,scoreLabelY+48);
        H.part(c,o,id+'-score-name','label',hot=>H.text(c,'score',end+22,scoreLabelY,{color:hot||C.blueLt}));
        H.part(c,o,id+'-goal-name','label',hot=>H.text(c,'real goal',end+6,goalLabelY,{color:hot||C.tealLt}));
        H.part(c,o,id+'-name-links','leader',hot=>{
          K.path(c,{points:[[end+4,sy],[end+20,scoreLabelY-12]],stroke:hot||C.blueLt,width:2});
          K.path(c,{points:[[end+4,gy],[end+4,goalLabelY-12]],stroke:hot||C.tealLt,width:2});
        });
        if(target)H.part(c,o,'pressure','arrow',hot=>K.path(c,{
          points:[[end-48,sy+42],[end-5,sy+5]],stroke:hot||C.amber,width:6,arrow:true,head:18,headStyle:'open'}));
        if(target)H.part(c,o,'gap-name','label',hot=>H.text(c,'gap',R+22,top+78,
          {color:hot||H.mix(C.textDim,C.coral,F.seg(.6+12.4*q,4,7.5))}));
        for(const [name,n,y] of [['score',score,250+dy],['goal',goal,360+dy]]){
          H.part(c,o,id+'-'+name+'-readout-name','label',hot=>H.text(c,name,1244,y,{align:'right',color:hot||C.textDim}));
          H.part(c,o,id+'-'+name+'-readout','number',hot=>H.text(c,String(Math.round(n)),1244,y+62,
            {align:'right',size:60,color:hot||(t>=.6&&t<13?C.amber:C.text)}));
        }
      },
      drawGap(c){
        // The coral band is the gap itself; it has no numerical annotation.
        H.part(c,o,'effort','label',hot=>H.text(c,'effort over time',R,650,{align:'right',color:hot||C.textDim}));
      }
    });
    H.note(ctx,o,noteName);
  });}
  K.register('aiwGoodhart',{draw},{prefix:'aiw'});
})();
