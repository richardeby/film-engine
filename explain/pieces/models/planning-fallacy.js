/* Two student groups, one day scale and one changed forecasting instruction.
   Forecasts stand above each line, finishes run below it.
   Group averages from one 1994 experiment; schematic figures and travel.
   Three groups took part; two are shown. Ledger L001-L010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  // Day 0 is when the task is set; past tasks stand to its left.
  const axis=day=>560+day*580/8;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const text=(id,name,x,y,extra={})=>part(id,'label',hot=>{
      ctx.save();ctx.font=F.font(extra.size||36,extra.weight||500);
      ctx.translate(x,y);ctx.scale(Math.min(1,(extra.width||Infinity)/ctx.measureText(name).width),1);
      H.text(ctx,name,0,0,{...extra,color:hot||extra.color||C.text});ctx.restore();
    });
    H.title(ctx,o,'Planning fallacy');
    H.stage(ctx,o,t<2?'1. The same one-hour task':t<4?'2. One links past tasks to it':
      t<6.4?'3. Each forecasts a finish day':t<10.6?'4. Both work at the same pace':
      t<11.6?'5. Late on average, or on time':'6. Only the forecast moved');
    text('day-unit','days',1216,316,{align:'right',color:C.textDim});
    M.comparison(ctx,t,{start:.6,end:13.2,steps:1000,ease:'linear',
      setting:{label:'Linked past tasks to this task before forecasting',values:[false,true]},
      sample:(step,linked)=>linked?7:5.5,
      drawCopy(c,s){
        const linked=s.settingValue,id=linked?'b':'a',base=linked?585:330,clock=s.t;
        const finish=linked?7:6.8,link=linked?F.smooth(F.seg(clock,2,3.8)):0;
        text(id+'-setting',linked?'linked past tasks first':'just asked for a date',64,base-156,{width:520});
        part(id+'-student','student',hot=>{
          const x=150;
          K.marker(c,{x,y:base-88,rx:27,fill:hot||C.textDim});
          K.box(c,{x:x-31,y:base-52,w:62,h:72,radius:18,fill:hot||C.blueLt});
          K.path(c,{points:[[x-16,base+16],[x-22,base+62]],stroke:hot||C.textDim,width:13});
          K.path(c,{points:[[x+16,base+16],[x+22,base+62]],stroke:hot||C.textDim,width:13});
          K.path(c,{points:[[x+26,base-38],[x+58,base-24],[x+96,base-46]],stroke:hot||C.textDim,width:12});
        });
        part(id+'-scale','scale',hot=>{
          K.path(c,{points:[[560,base],[1140,base]],stroke:hot||C.blueLt,width:4});
          for(let day=0;day<=8;day++)K.path(c,{points:[[axis(day),base-7],[axis(day),base+7]],stroke:hot||C.blueLt,width:3});
        });
        // The same three past tasks: a heap in one copy, a linked row in the other.
        if(linked)part('past-link','link',hot=>{
          const last=316+2*(10+64*link)+58;
          K.path(c,{points:[[347,base-48],[last,base-48]],stroke:hot||C.amber,width:.01+10*link});
          K.path(c,{points:[[last,base-48],[last+.1+48*link,base-48]],
            stroke:hot||C.amber,width:.01+10*link,arrow:link>.6,head:20,headStyle:'open'});
        });
        part(id+'-past','past-tasks',hot=>{
          for(let j=0;j<3;j++){
            const x=316+j*(10+64*link),y=base-86+j*6*(1-link);
            K.box(c,{x,y,w:62,h:74,radius:4,fill:C.navy,
              stroke:hot||(linked&&clock>=2&&clock<4?C.amber:C.blueLt),width:3});
            K.path(c,{points:[[x+14,y+24],[x+49,y+24]],stroke:hot||C.blueLt,width:4});
            K.path(c,{points:[[x+14,y+44],[x+37,y+44]],stroke:hot||C.blueLt,width:4});
          }
        });
        text(id+'-past-name','past tasks',316,base-98,{color:C.textDim});
        // Forecast lane: a flag planted above the line; its value shows on landing.
        const plant=F.smooth(F.seg(clock,4,6.2)),landed=clock>=6.2;
        const flagX=F.lerp(660,axis(s.value),plant),moving=clock>=4&&clock<6.4;
        part(id+'-forecast','forecast-flag',hot=>{
          K.path(c,{points:[[flagX,base],[flagX,base-84],[flagX+58,base-62],[flagX,base-40]],
            stroke:hot||(moving?C.amber:C.text),width:6});
        });
        text(id+'-forecast-name','forecast',flagX,base-98,{align:'center',color:moving?C.amber:C.textDim});
        text(id+'-forecast-value',landed?s.value.toFixed(1):'?',flagX+74,base-20,
          {size:56,weight:600,color:moving?C.amber:C.text});
        // Finish lane: the task's leading edge is the day reached, below the line.
        const handed=F.smooth(F.seg(clock,.6,2)),day=Math.min(finish,7*F.seg(clock,6.4,10.6));
        const edge=clock<6.4?F.lerp(800,560,handed):axis(day),done=day>=finish;
        const working=clock>=.6&&clock<2||clock>=6.4&&!done;
        part(id+'-task','task',hot=>{
          K.box(c,{x:edge-104,y:base+12,w:104,h:58,radius:6,fill:done?C.tealDk:C.navy,
            stroke:hot||(working?C.amber:C.blueLt),width:4});
        });
        text(id+'-task-name',done?'done':'task',edge-52,base+54,{align:'center',width:92});
        if(done)text(id+'-finish-value',finish.toFixed(1),edge+16,base+62,{size:56,weight:600});
        if(!linked){
          part('late-gap','gap',hot=>{
            const end=axis(Math.max(5.5,day));
            K.path(c,{points:[[axis(5.5),base],[Math.max(axis(5.5)+.1,end),base]],
              stroke:hot||(day>5.5?C.coral:C.blueLt),width:day>5.5?16:4});
          });
          if(clock>=10.6)part('late-gap-name','label',hot=>{
            const right=edge-122;H.text(c,'1.3 days late',right,base+54,{align:'right',color:hot||C.coral});
            // Coral is also the highlight color, so a selected label gains an underline.
            if(hot){c.save();c.font=F.font(36,500);const w=c.measureText('1.3 days late').width;c.restore();
              K.path(c,{points:[[right-w,base+64],[right,base+64]],stroke:hot,width:5});}
          });
        }else if(clock>=10.6)text('on-time-name','about on time',edge-122,base+54,{align:'right',color:C.textDim});
      },
      drawGap(c,s){
        // Where the other forecast stood, and how far the linked one moved.
        const q=F.smooth(F.seg(s.t,11.6,13.2)),left=axis(5.5),right=F.lerp(left,axis(7)-12,q),y=547;
        const drop=F.smooth(F.seg(s.t,10.7,11.6));
        if(s.t>=10.7)part('first-forecast-line','reference',hot=>
          K.path(c,{points:[[left,414],[left,414.1+170.9*drop]],stroke:hot||C.amber,width:4,dash:[9,9]}));
        if(s.t>=11.6)part('forecast-shift','forecast-difference',hot=>{
          K.path(c,{points:[[left,y],[Math.max(left+.1,right),y]],stroke:hot||C.amber,width:9});
          K.path(c,{points:[[right-20*q,y-15*q],[right,y],[right-20*q,y+15*q]],stroke:hot||C.amber,width:9});
        });
      }
    });
    if(o.labels)text('note','One 1994 student experiment. Averages; 3 groups, 2 shown.',64,694,{color:C.textDim,width:1152});
  });}
  K.register('modelsPlanningFallacy',{draw},{prefix:'models'});
})();
