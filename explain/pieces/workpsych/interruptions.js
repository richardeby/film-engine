/* Viewer's place in an example UNRAVEL sequence. Experiment 2 means
   are rates per thousand tries, independent of the example. N001-N009. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const order='UNRAVEL',center=i=>110+118*i;
  // Leave the right column clear even when the font is unusually wide.
  function heading(ctx,o,draw,text,size){
    ctx.save();
    ctx.font=F.font(size,500);
    const scale=Math.min(1,800/ctx.measureText(text).width);
    ctx.translate(64,0);ctx.scale(scale,1);ctx.translate(-64,0);
    draw(ctx,o,text);
    ctx.restore();
  }
  function loop(ctx,o,t){
    const back=t>=10,held=t>=4.2&&t<8.6;
    H.part(ctx,o,'loop','route',hot=>K.path(ctx,{
      points:[[center(6),378],[center(6),409],[center(0),409],[center(0),380]],
      stroke:hot||C.blueLt,width:3,arrow:true,head:14}));
    for(let i=0;i<order.length;i++){
      const x=center(i),used=t>=[1.8,3,4.2,Infinity,10,Infinity,Infinity][i],skip=back&&i===3;
      H.part(ctx,o,'step-'+order[i],'tile',hot=>{
        K.box(ctx,{x:x-46,y:286,w:92,h:92,radius:14,fill:used?C.indigo:C.navy,
          stroke:hot||(skip?C.coral:used?C.blueLt:C.blue),width:hot?10:skip?7:3});
        H.text(ctx,order[i],x,349,{size:56,weight:650,align:'center',color:hot||(skip?C.coral:C.text)});
        if(used)K.path(ctx,{points:[[x-19,365],[x+19,365]],stroke:hot||C.blueLt,width:5});
        if(skip){
          H.text(ctx,'skipped',501,240,{align:'right',color:C.coral,weight:hot?750:550});
          K.path(ctx,{points:[[x,255],[x,285]],stroke:C.coral,width:hot?8:4});
        }
      });
    }
    // A single unowned disc stays above the letters, including on the long trip.
    const [start,end,from,to]=t<1.8?[.6,1.8,0,0]:t<3?[1.8,3,0,1]:
      t<8.6?[3,4.2,1,2]:[8.6,10,2,4];
    const point=M.moverPoint([[center(from),to===0?200:212],[center(to),212]],
      F.seg(t,start,end),{ease:F.smooth});
    M.mover(ctx,t,{echoes:0,color:held?C.blue:C.amber,outline:held?C.blueLt:C.amberCore,
      sample:()=>({point,width:96,height:96})});
    const [x,y]=point;
    E.parts.unowned(ctx,()=>K.path(ctx,{points:[[x-22,y-10],[x,y+14],[x+22,y-10]],
      stroke:C.ink,width:10,join:'round'}));
  }
  function screen(ctx,o,t){
    const up=t>=4.2&&t<8.6;
    const left=896,mid=1062,top=40,bottom=408;
    const y=M.moverPoint([[0,380],[0,top]],F.seg(t,4.2,5.2)-F.seg(t,7.6,8.6),{ease:F.smooth})[1];
    H.part(ctx,o,'screen-name','label',hot=>H.text(ctx,'the screen',mid,458,
      {align:'center',color:hot||C.textDim}));
    function display(){
      H.part(ctx,o,'display','screen',hot=>{
        K.box(ctx,{x:left,y:top,w:332,h:348,radius:16,fill:C.navy,stroke:hot||C.blueLt,width:4});
        const pair=t<1.8?'B 2':t<3?'D 7':t<7.6?'F 4':'B 2';
        H.text(ctx,pair,mid,262,{align:'center',size:124,weight:600,color:hot||C.text});
      });
    }
    if(up)display();
    H.part(ctx,o,'copy','card',hot=>{
      // Only the lip projects below the screen until the card slides up.
      K.box(ctx,{x:left,y,w:332,h:bottom-y,radius:16,fill:up?C.indigo:C.navy,
        stroke:hot||(up?C.amber:C.blue),width:hot?7:4});
      // Omit fully hidden marks so their bounds stay inside the card.
      const limit=bottom-5;
      if(!up||y+28>=limit)return;
      ctx.save();ctx.beginPath();ctx.rect(left+12,top,308,limit-top);ctx.clip();
      for(const [letter,x,a,b] of [['v',mid-74,5.2,6.3],['y',mid+74,6.3,7.4]]){
        H.text(ctx,letter,x,y+112,{size:104,weight:600,align:'center',color:hot||C.text});
        const slot=y+322;
        if(slot-2<limit)K.path(ctx,{points:[[x-57,slot],[x+57,slot]],stroke:hot||C.blueLt,width:4});
        // The line under each prompt carries its copy down into the empty place.
        const line=M.moverPoint([[x,y+144],[x,slot]],F.seg(t,a,b),{ease:F.smooth})[1];
        if(line-3<limit)K.path(ctx,{points:[[x-57,line],[x+57,line]],stroke:hot||(t<a?C.blue:C.amber),width:6});
        if(t>=a&&line-112<limit){
          ctx.save();ctx.beginPath();ctx.rect(x-58,y+150,116,168);ctx.clip();
          const glyph=()=>H.text(ctx,letter,x,line-32,{size:100,weight:600,align:'center',color:hot||C.amber});
          if(t<b)E.parts.unowned(ctx,glyph);
          else glyph();
          ctx.restore();
        }
      }
      ctx.restore();
    });
    if(!up)display();
  }
  function results(ctx,o,t){
    const later='next four steps, average';
    ctx.save();ctx.font=F.font(36,500);
    const x=Math.max(512,84+ctx.measureText(later).width);
    ctx.font=F.font(56,650);
    const unit=Math.min(14,(1242-x-18-ctx.measureText('43').width)/43);
    ctx.restore();
    H.part(ctx,o,'rate-heading','label',hot=>H.text(ctx,'Wrong step, per 1,000 tries',64,466,
      {weight:650,color:hot||C.text}));
    for(const [id,name,y,n,a,b] of [['first','first step back',526,43,10.4,11.8],['later',later,614,20,12,13.2]]){
      const w=M.moverPoint([[0,0],[unit*n,0]],F.seg(t,a,b))[0];
      H.part(ctx,o,id+'-name','label',hot=>H.text(ctx,name,64,y+12,{color:hot||C.text}));
      H.part(ctx,o,id+'-rate','bar',hot=>{
        // Each rate owns half of the same zero line, even before it grows.
        const [start,end]=id==='first'?[490,571]:[569,650];
        K.path(ctx,{points:[[x,start],[x,end]],cap:'butt',stroke:hot||C.textDim,width:hot?7:4});
        if(w>0)K.box(ctx,{x,y:y-34,w,h:68,radius:0,fill:hot||(t<b?C.amber:C.blueLt)});
        if(n===43&&t>=13.2)K.path(ctx,{points:[[x+20*unit,y],[x+w,y]],cap:'butt',stroke:C.coral,width:hot?76:68});
        if(t>=b)H.text(ctx,String(n),x+w+18,y+19,{size:56,weight:650,color:hot||C.amber});
      });
    }
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    heading(ctx,o,H.title,'Losing your place in seven steps',44);
    heading(ctx,o,H.stage,t<4.2?'1. One rule per turn, in order':t<7.6?'2. Stop and copy two letters':
      t<10.4?'3. Back, but one step too far':'4. The first step back slips more',36);
    loop(ctx,o,t);
    screen(ctx,o,t);
    results(ctx,o,t);
    H.note(ctx,o,'Example slip. Averages from 100 students.');
  });}
  K.register('workpsychInterruptions',{draw},{prefix:'workpsych'});
})();
