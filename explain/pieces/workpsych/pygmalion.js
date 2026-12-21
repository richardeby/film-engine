/* One schematic pass: random label, changed treatment, confidence and score.
   Shared page kit and Flow movers; basis P001-P012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const CROSS=F.sample([[435,250],[650,250],[670,280],[690,300],[760,300],[938,300]],false,20);
  const TREAT=[[260,400],[300,270],...CROSS];
  const RETURN=[[1223,436],[1260,414],[1260,220],[1240,200],
    [350,200],[320,225],[320,242],[276,242]];
  const stages=[[0,'1. A name picked at random'],[2.6,'2. The instructor expects more'],
    [3.6,'3. B is treated a bit differently'],[8.4,"4. B's confidence, then score, rise"],
    [10.6,'5. It looks like proof'],[12.1,'The label was random: the treatment did it']];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    ctx.save();ctx.font=F.font(36,600);
    const fit=(full,short,width)=>ctx.measureText(full).width<=width?full:short;
    const names=['warmer',fit('more feedback','feedback',260),fit('harder tasks','tasks',260),fit('more turns','turns',260)];
    const widths=names.map(s=>Math.max(100,ctx.measureText(s).width+24));
    const tag='high',tagWidth=ctx.measureText(tag).width+20,tagX=610-tagWidth/2;
    const rosterName=s=>fit('Trainee '+s,s,600-tagWidth-320);
    const scoreName=fit('score (schematic)','schematic score',515);
    const note=fit("Schematic. In the experiments names were random and people weren't told.",
      fit("Schematic. Names were random; people weren't told.",'Schematic. Names random; people not told.',1152),1152);
    ctx.restore();
    const progress=(a,b)=>M.moverPoint([[0,0],[1,0]],F.seg(t,a,b),{ease:F.smooth})[0];
    const expect=progress(2.6,3.6),confidence=progress(8.4,9.4),score=progress(9.4,10.6),gap=progress(12.1,13.4);
    H.title(ctx,o,'Pygmalion effect');
    H.stage(ctx,o,fit(stages.filter(([at])=>t>=at).at(-1)[1],'Random label: treatment made the gap',1152));
    part('treatment-tracks','route',hot=>K.path(ctx,{points:TREAT,
      stroke:hot||(t>=3.6&&t<8.4?C.amber:t>=8.4?C.blue:C.dusk),width:3}));
    part('return-track','route',hot=>K.path(ctx,{points:RETURN,
      stroke:hot||(t>=10.6&&t<11.8?C.amber:t>=11.8?C.blue:C.dusk),width:3}));
    part('expectation-meter','gauge',hot=>{
      K.box(ctx,{x:70,y:230,w:220,h:24,radius:7,fill:C.navy,stroke:hot||C.blueLt,width:2});
      K.box(ctx,{x:74,y:234,w:88+112*expect,h:16,radius:4,fill:hot||(t>=2.6&&t<3.6?C.amber:C.blueLt)});
      K.path(ctx,{points:[[188,225],[188,259]],stroke:hot||C.textDim,width:2});
    });
    label('expects-name','expects',70,216,{color:C.textDim});
    part('instructor','person',hot=>{
      K.marker(ctx,{x:185,y:335,rx:43,fill:hot||C.blueLt});
      K.box(ctx,{x:145,y:389,w:80,h:122,radius:23,fill:hot||C.indigo,stroke:hot||C.blueLt,width:3});
      for(const points of [[[151,411],[111,478],[111,503]],[[219,411],[245,400],[260,400]],
        [[168,511],[149,593]],[[202,511],[222,593]]])
        K.path(ctx,{points,stroke:hot||C.blueLt,width:16,cap:'round'});
    });
    part('instructor-desk','desk',hot=>K.path(ctx,{points:[[80,512],[276,512],[264,512],[264,597]],stroke:hot||C.blueLt,width:7}));
    part('roster','roster',hot=>{
      K.box(ctx,{x:310,y:445,w:310,h:128,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:2});
      for(const y of [452,516])K.box(ctx,{x:610-tagWidth,y,w:tagWidth,h:44,radius:7,fill:C.navy,stroke:hot||C.blue,width:1});
    });
    label('roster-a-name',rosterName('A'),320,486);
    label('roster-b-name',rosterName('B'),320,550);
    part('die','randomizer',hot=>{
      M.transformation(ctx,t-.55,{duration:1.1,hold:.05,stages:[{label:'Draw'},{label:'Picked'}],draw(c,s){
        const q=s.from===1?1:s.p;
        c.save();c.translate(600,400);c.rotate(q*Math.PI*2);
        K.box(c,{x:-29,y:-29,w:58,h:58,radius:10,fill:C.navy,stroke:hot||(t>=.6&&t<1.6?C.amber:C.blueLt),width:3});
        for(const [x,y] of [[-12,-12],[12,12]])K.marker(c,{x,y,rx:5,fill:hot||C.blueLt});
        c.restore();
      }});
    });
    // A compact high-potential tag lands only in B's roster slot.
    const tagAt=time=>M.moverPoint([[tagX,445],[tagX,538]],F.seg(time,1.6,2.6),{ease:F.smooth});
    if(t<2.6){
      const [x,y]=tagAt(t);
      M.mover(ctx,t,{sample:time=>({point:tagAt(time),width:tagWidth,height:44}),echoes:0,
        color:t>=1.6?C.amber:C.navy,outline:t>=1.6?C.amberCore:C.blue});
      E.parts.unowned(ctx,()=>H.text(ctx,tag,x,y+12,{align:'center',weight:600,color:t>=1.6?C.ink:C.textDim}));
    }
    part('roster-tag','tag',hot=>{
      K.box(ctx,{x:610-tagWidth,y:516,w:tagWidth,h:44,radius:7,fill:C.navy,stroke:hot||C.blue,width:1});
      if(t>=2.6){K.box(ctx,{x:610-tagWidth,y:516,w:tagWidth,h:44,radius:7,fill:hot||C.blueLt});
        H.text(ctx,tag,tagX,550,{align:'center',weight:600,color:C.navy});}
      K.path(ctx,{points:[[tagX,560],[tagX,586]],stroke:hot||C.textDim,width:2});
      H.text(ctx,fit('high potential','potential',290),310,615,{color:hot||(t>=2.6?C.text:C.textDim)});
    });
    for(const [id,x,name,bx] of [['a',675,'A',735],['b',1135,'B',1195]]){
      part(id+'-trainee','person',hot=>{
        K.marker(ctx,{x,y:373,rx:34,fill:hot||C.blueLt});
        K.box(ctx,{x:x-32,y:417,w:64,h:88,radius:18,fill:hot||C.indigo,stroke:hot||C.blueLt,width:3});
        for(const points of [[[x-27,430],[x-43,497]],[[x+27,430],[x+43,497]],
          [[x-14,505],[x-30,573]],[[x+14,505],[x+30,573]]])
          K.path(ctx,{points,stroke:hot||C.blueLt,width:14,cap:'round'});
      });
      label(id+'-name',name,x,614,{align:'center'});
      part(id+'-score','gauge',hot=>{
        const h=108+(id==='b'?36*score:0);
        K.box(ctx,{x:bx,y:340,w:56,h:240,radius:8,fill:C.navy,stroke:hot||C.blueLt,width:2});
        K.box(ctx,{x:bx+5,y:580-h,w:46,h:h-5,radius:4,fill:hot||(id==='b'&&t>=9.4&&t<10.6?C.amber:C.blueLt)});
      });
    }
    part('shared-score-scale','scale',hot=>K.path(ctx,{points:[[723,580],[1260,580]],stroke:hot||C.blueLt,width:3}));
    label('score-name',scoreName,1250,652,{align:'right',color:C.textDim});
    part('confidence-gauge','gauge',hot=>{
      K.box(ctx,{x:1100,y:226,w:140,h:24,radius:6,fill:C.navy,stroke:hot||C.blueLt,width:2});
      K.box(ctx,{x:1104,y:230,w:45+56*confidence,h:16,radius:3,fill:hot||(t>=8.4&&t<9.4?C.amber:C.blueLt)});
    });
    label('confidence-name','confidence',1084,250,{align:'right',color:C.textDim});
    part('score-gap','bracket',hot=>{
      const y=472-36*gap;
      ctx.save();ctx.setLineDash([10,10]);
      K.path(ctx,{points:[[791,472],[791+(1200-791)*gap,472]],stroke:hot||(gap?C.textDim:C.blue),width:2});ctx.restore();
      K.path(ctx,{points:[[1202,472],[1210,472],[1210,y],[1202,y]],stroke:hot||(gap?C.coral:C.blue),width:12,trim:true,p:gap});
      if(!gap)K.box(ctx,{x:1210,y:472,w:.01,h:.01,fill:C.blue});
    });
    part('gap-name','label',hot=>{
      if(!gap){K.box(ctx,{x:1230,y:328,w:.01,h:.01,fill:C.textDim});return;}
      K.path(ctx,{points:[[1210,337],[1210,436]],stroke:hot||C.textDim,width:2,trim:true,p:gap});
      ctx.save();ctx.font=F.font(36,500);const caption=fit('the gap','gap',155),w=ctx.measureText(caption).width;
      K.box(ctx,{x:1230-w-8,y:292,w:w+16,h:45,fill:C.navy});
      ctx.beginPath();ctx.rect(1230-w-8,292,(w+16)*gap,45);ctx.clip();
      H.text(ctx,caption,1230,328,{align:'right',weight:hot?600:500,color:hot||C.coral});ctx.restore();
    });
    M.mover(ctx,t,{position:time=>M.moverPoint(RETURN,F.seg(time,10.6,11.8),{ease:F.smooth}),
      diameter:28,echoes:0,color:t>=10.6&&t<11.8?C.amber:C.textDim,outline:C.blue});
    if(t>=11.8&&t<12.1)M.arrival(ctx,F.seg(t,11.8,12.1),{x:70,y:230,w:220,h:24});
    names.forEach((name,i)=>{
      const start=3.6+i*1.2,end=start+1.2,home=[435,250+i*50],dock=[938,501-i*52];
      // One shared crossing, top-first departure and bottom-first arrival.
      const path=[home,...CROSS,dock];
      const at=time=>M.moverPoint(path,F.seg(time,start,end),{ease:F.smooth});
      const active=t>=start&&t<end,done=t>=end;
      M.mover(ctx,t,{sample:time=>({point:at(time),width:widths[i],height:44}),echoes:0,
        color:active?C.amber:done?C.indigo:C.navy,outline:active?C.amberCore:done?C.blueLt:C.blue});
      E.parts.unowned(ctx,()=>{const [x,y]=at(t);H.text(ctx,name,x,y+12,
        {align:'center',weight:600,color:active?C.ink:done?C.text:C.textDim});});
    });
    H.note(ctx,o,note);
  });}
  K.register('workpsychPygmalion',{draw},{prefix:'workpsych'});
})();
