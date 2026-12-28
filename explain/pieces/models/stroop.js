/* Same three answers on separate sheets. Adjusted means per 100 colors.
   Each marker follows its row's share of the full score. Claims T001-T009. */
(function(){
  'use strict';
  const H=EXPLAIN.pageKit,K=EXPLAIN.kit,M=EXPLAIN.motion,F=window.FLAT,C=F.C;
  const ITEMS=[
    {x:326,name:'blue',ink:'#52adff',word:'red'},
    {x:726,name:'red',ink:'#ff2942',word:'green'},
    {x:1126,name:'green',ink:'#65fa83',word:'blue'}
  ];
  const SCORE={squares:63.3,words:110.3},ZERO=230,UNIT=8,STEPS=1000;
  const STAGES=[[0,'1. Same ink, same right answer'],[2.4,'2. But this word says red'],
    [4.6,'3. Go through a whole sheet'],[11.6,'4. The words take longer']];

  // Keep the full wording on one baseline even with wide fallback metrics.
  function line(c,text,x,y,limit,style={}){
    c.save();
    c.font=F.font(style.size||36,style.weight||500);
    c.translate(x,y);
    c.scale(Math.min(1,limit/c.measureText(text).width),1);
    H.text(c,text,0,0,style);
    c.restore();
  }
  function rowName(c,o,id,name,y){
    H.part(c,o,id,'label',hot=>line(c,name,64,y,148,{color:hot||C.textDim}));
  }
  function item(c,o,row,{x,name,ink,word},y,lit){
    const lower=row==='words',id=row+'-'+name;
    H.part(c,o,id,'mark',hot=>{
      if(lower){
        line(c,word,x,363,286,{size:80,weight:800,align:'center',color:ink});
        if(hot)K.path(c,{points:[[x-60,380],[x+60,380]],stroke:hot,width:4});
      }else K.box(c,{x:x-35,y:141,w:70,h:70,radius:0,fill:ink,stroke:hot,width:6});
    });
    H.part(c,o,id+'-answer','label',hot=>{
      const w=name==='green'?164:132;
      K.box(c,{x:x-w/2,y:y-22,w,h:44,radius:14,fill:lit?C.dusk:C.navy,
        stroke:hot||(lit?C.blueLt:C.indigo),width:hot?5:2});
      line(c,name,x,y+12,w-16,{align:'center',weight:600,
        color:lit?C.text:H.mix(C.ink,C.textDim,.76)});
    });
  }
  function conflict(c,o){
    H.part(c,o,'word-says','label',hot=>{
      const p=F.seg(o.clock,2.4,4.6),open=H.sub(F.seg(p,.32,.74),0,1);
      // The folded tag slips along the foot of the word, clear of the answer.
      const x=F.lerp(ITEMS[0].x-32,ITEMS[0].x+80,F.seg(p,0,.32));
      const y=385+35*open-4*H.sub(F.seg(p,.74,1),0,1);
      const w=64+136*open,h=3+41*open;
      K.box(c,{x,y:y-h/2,w,h,radius:8,fill:C.navy,
        stroke:hot||(p>0&&p<1?C.amber:C.textDim),width:hot?5:2});
      // A short leader ties the tag to the printed word it reads.
      const q=F.seg(p,.74,1);
      if(q>0)K.path(c,{points:[[x+36,y-h/2],[x+36,335],[x-4,335]],trim:true,p:q,
        stroke:hot||C.textDim,width:hot?5:3});
      if(open===1)line(c,'says red',x+w/2,y+12,w-16,{align:'center',color:hot||C.text});
    });
  }
  function markerX(clock,fraction){
    const [blue,red,green]=ITEMS;
    if(clock<2.4)return F.lerp(160,blue.x,F.seg(clock,.6,2.4));
    // Briefly rest at red while the score continues to advance.
    if(fraction<.5)return F.lerp(blue.x,red.x,F.seg(fraction,0,.47));
    return F.lerp(red.x,green.x,F.seg(fraction,.53,1));
  }
  function copy(c,o,s){
    const row=s.settingValue,lower=row==='words',score=SCORE[row],fraction=s.value/score;
    const answerY=lower?416:248,x=markerX(o.clock,fraction);
    rowName(c,o,row+'-name',row,lower?351:188);
    ITEMS.forEach(entry=>item(c,o,row,entry,answerY,x>=entry.x));
    H.part(c,o,row+'-marker','mark',hot=>{
      K.box(c,{x:x-34,y:answerY+28,w:68,h:10,radius:5,fill:hot||C.amber});
    });
    if(lower)conflict(c,o);
    const y=lower?594:510;
    rowName(c,o,row+'-scale',row,y+43);
    if(!s.value)return;
    H.part(c,o,row+'-time','bar',hot=>{
      const landed=s.value===score,w=UNIT*s.value;
      K.box(c,{x:ZERO,y,w,h:62,radius:0,fill:hot||(landed?C.blueLt:C.amber)});
      if(landed)H.text(c,score.toFixed(1),ZERO+w-16,y+51,
        {align:'right',size:56,weight:600,color:C.ink});
    });
  }
  function difference(c,o,s){
    const p=F.seg(o.clock,11.6,13);
    if(!p)return;
    H.part(c,o,'result-gap','mark',hot=>{
      const a=ZERO+UNIT*s.values[0].value,b=a+UNIT*s.gap*p,color=hot||C.coral;
      K.path(c,{points:[[a,583-6*p],[a,583],[b,583],[b,583+6*p]],stroke:color,width:hot?9:5});
      if(p===1)line(c,s.gap.toFixed(1)+' more',(a+b)/2,560,b-a-16,
        {align:'center',color,size:56,weight:hot?800:600});
    });
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Name the ink, not the word');
    H.stage(ctx,o,STAGES.filter(([at])=>o.clock>=at).at(-1)[1]);
    H.part(ctx,o,'seconds','label',hot=>line(ctx,'Seconds for 100 colors, with error penalty',
      ZERO,494,974,{color:hot||C.text}));
    rowName(ctx,o,'average','Averages',494);
    M.comparison(ctx,o.clock,{start:4.6,end:11.6,steps:STEPS,ease:'linear',
      setting:{label:'Same inks on separate sheets',values:['squares','words']},
      sample:(step,row)=>Math.min(SCORE[row],step*SCORE.words/STEPS),
      drawCopy:(c,s)=>copy(c,o,s),drawGap:(c,s)=>difference(c,o,s)});
    H.part(ctx,o,'zero','axis',hot=>K.path(ctx,{points:[[ZERO,506],[ZERO,660]],
      stroke:hot||C.textDim,width:hot?5:2}));
    const note='Three of 100 items. Sheets were done separately.';
    ctx.save();ctx.font=F.font(36,500);
    ctx.translate(64,0);ctx.scale(Math.min(1,1152/ctx.measureText(note).width),1);ctx.translate(-64,0);
    H.note(ctx,o,note);ctx.restore();
  });}
  K.register('modelsStroop',{draw},{prefix:'models'});
})();
