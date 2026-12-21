/* Schematic signaling: cheaper tailoring, weaker pull, stronger work history.
   Shared page kit and Flow movers; page basis C001-C012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const TOP=[[590,430],[950,430],[1050,490]],BOTTOM=[[620,590],[950,590],[1050,540]];
  const SEND=[[490,395],[590,430],[950,430],[985,430]];
  const stages=[[0,'1. Tailoring took time'],[3.2,'2. So it said something'],
    [5.4,'3. 2023: one click writes it'],[7.4,'4. Tailored letters got cheap'],
    [9.6,'5. Tailoring counted far less'],[11.6,'6. Work history counted more']];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    const progress=(a,b)=>M.moverPoint([[0,0],[1,0]],F.seg(t,a,b),{ease:F.smooth})[0];
    const cheap=progress(5.4,6.4),snap=progress(6.4,7.4),thin=progress(9.6,11.6),history=progress(11.6,13.4);
    const tailoringColor=t>=9.6?(t<11.6?C.coral:H.mix(C.blue,C.coral,.65)):
      t>=3.2&&t<5.4?C.amber:C.blue;
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,width)=>ctx.measureText(full).width<=width?full:short;
    const note=t<11.6?'One platform: short online jobs, 2023.':
      fit('One freelancing platform, 2023. Hiring held level.',
        'One platform, 2023. Hiring held level.',1152);
    const buttonName=fit('AI letter writer, 2023','AI writer, 2023',460);
    const effortName=t>=6.4?fit('a click','click',180):fit('more time','effort',180);
    const jobsName=fit('past jobs','jobs',180);
    ctx.restore();
    H.title(ctx,o,'Cover letters and AI');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    part('tailoring-channel','signal',hot=>K.path(ctx,{points:TOP,stroke:hot||tailoringColor,width:44-23*thin,cap:'butt'}));
    part('history-channel','signal',hot=>K.path(ctx,{points:BOTTOM,
      stroke:hot||(t>=11.6?C.amber:C.blue),width:12+33*history,cap:'butt'}));
    label('tailoring-name','tailoring',790,540,{align:'center',color:t>=9.6&&t<11.6?C.coral:C.text});
    label('history-name','work history',790,650,{align:'center'});

    part('applicant','person',hot=>{
      K.marker(ctx,{x:132,y:295,rx:45,fill:hot||C.blueLt});
      K.box(ctx,{x:91,y:353,w:82,h:125,radius:23,fill:C.indigo,stroke:hot||C.blueLt,width:3});
      for(const points of [[[101,375],[70,451],[83,518]],[[163,375],[205,467],[245,467]],
        [[113,478],[91,588]],[[151,478],[180,588]]])K.path(ctx,{points,stroke:hot||C.blueLt,width:18});
    });
    label('applicant-name','applicant',70,222);
    part('desk','desk',hot=>{
      K.path(ctx,{points:[[70,515],[365,515]],stroke:hot||C.blueLt,width:8});
      for(const x of [90,345])K.path(ctx,{points:[[x,515],[x,602]],stroke:hot||C.blueLt,width:7});
    });
    part('letter','letter',hot=>{
      K.box(ctx,{x:390,y:250,w:200,h:220,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3});
      const lines=[[414,312,150],[414,345,124],[414,378,144],[414,411,108],[414,444,136]];
      lines.forEach(([x,y,w],i)=>{
        K.path(ctx,{points:[[x,y],[x+w,y]],stroke:hot||C.blueLt,width:6});
        const q=F.clamp(progress(1.9,3.2)*5-i);
        if(q>0)K.path(ctx,{points:[[x,y],[x+w,y]],stroke:hot||(t<3.2?C.amber:C.blueLt),width:6,trim:true,p:q});
      });
    });
    part('clock','clock',hot=>{
      K.marker(ctx,{x:275,y:315,rx:48,fill:C.navy,stroke:hot||C.blueLt,width:3});
      for(const a of [-Math.PI/2,0,Math.PI/2,Math.PI])K.path(ctx,{points:[
        [275+39*Math.cos(a),315+39*Math.sin(a)],[275+44*Math.cos(a),315+44*Math.sin(a)]],stroke:hot||C.textDim,width:3});
      const sweep=progress(.6,1.9),angle=-Math.PI/2+Math.PI*1.55*sweep-Math.PI*1.4*snap;
      K.path(ctx,{points:[[275,315],[275+34*Math.cos(angle),315+34*Math.sin(angle)]],
        stroke:hot||((t>=.6&&t<1.9)||(t>=6.4&&t<7.4)?C.amber:C.blueLt),width:7});
    });
    label('time-name',effortName,275,407,{align:'center'});
    // The two tool letters begin as thin dim sheets in a closed output tray.
    const copies=[
      {path:[[680,236],[680,290],[665,330]],start:7.4,end:8.5,lines:[72,48,65,55]},
      {path:[[850,244],[850,290],[805,330]],start:8.5,end:9.6,lines:[52,73,41,68]}];
    copies.forEach(v=>{
      const active=t>=v.start&&t<v.end;
      const sample=time=>{
        const q=M.moverPoint([[0,0],[1,0]],F.seg(time,v.start,v.end),{ease:F.smooth})[0];
        return {point:M.moverPoint(v.path,F.seg(time,v.start,v.end),{ease:F.smooth}),width:110,height:4+136*q};
      };
      const {point:[x,y],width:w,height:h}=sample(t);
      M.mover(ctx,t,{sample,label:'',echoes:0,color:C.navy,
        outline:active?C.amberCore:t<v.start?C.blue:C.blueLt});
      E.parts.unowned(ctx,()=>{
        K.box(ctx,{x:x-w/2,y:y-h/2,w,h,radius:Math.min(7,h/2),fill:C.navy,
          stroke:active?C.amberCore:t<v.start?C.blue:C.blueLt,width:2});
        ctx.save();ctx.beginPath();ctx.rect(x-w/2,y-h/2,w,h);ctx.clip();
        v.lines.forEach((length,j)=>K.path(ctx,{points:[[x-39,y-h/2+26+j*27],[x-39+length,y-h/2+26+j*27]],
          stroke:active?C.amber:C.blueLt,width:5}));
        ctx.restore();
      });
    });
    part('ai-button','button',hot=>K.box(ctx,{x:535,y:170,w:480,h:60,radius:16,
      fill:hot||H.mix(C.navy,C.blue,cheap),stroke:hot||(t>=5.4&&t<6.4?C.amber:C.blueLt),width:3}));
    label('button-name',buttonName,775,210,{align:'center'});

    part('profile','profile',hot=>{
      K.box(ctx,{x:420,y:480,w:200,h:170,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3});
      for(let i=0;i<4;i++){
        const x=451+i*44,y=545,points=Array.from({length:10},(_,j)=>{
          const a=-Math.PI/2+j*Math.PI/5,r=j%2?6:14;return [x+r*Math.cos(a),y+r*Math.sin(a)];
        });
        K.path(ctx,{points,closed:true,fill:hot||C.blueLt,stroke:null});
      }
    });
    label('profile-name',jobsName,520,625,{align:'center'});
    part('employer','person',hot=>{
      K.marker(ctx,{x:1150,y:275,rx:44,fill:hot||C.blueLt});
      K.box(ctx,{x:1110,y:332,w:80,h:109,radius:22,fill:C.indigo,stroke:hot||C.blueLt,width:3});
      for(const points of [[[1116,352],[1070,399],[1045,399]],[[1183,352],[1226,424]],
        [[1130,441],[1111,473]],[[1169,441],[1196,473]]])K.path(ctx,{points,stroke:hot||C.blueLt,width:18});
    });
    label('employer-name','employer',1150,210,{align:'center'});
    part('callback','result',hot=>K.box(ctx,{x:1000,y:500,w:240,h:125,radius:17,fill:C.navy,
      stroke:hot||(t>=11.6?C.amber:C.blueLt),width:3}));
    label('callback-name','callback',1120,575,{align:'center'});

    // The original letter's traveling copy begins over its source letter.
    [{path:SEND,start:3.2,end:4.4,w:100,h:110,lines:[64,49,62,43]}].forEach(v=>{
      const active=t>=v.start&&t<v.end,at=time=>M.moverPoint(v.path,F.seg(time,v.start,v.end),{ease:F.smooth});
      const [x,y]=at(t);
      M.mover(ctx,t,{sample:time=>({point:at(time),width:v.w,height:v.h}),label:'',echoes:0,
        color:C.navy,outline:active?C.amberCore:C.blueLt});
      E.parts.unowned(ctx,()=>{
        K.box(ctx,{x:x-v.w/2,y:y-v.h/2,w:v.w,h:v.h,radius:7,fill:C.navy,
          stroke:active?C.amberCore:C.blueLt,width:2});
        v.lines.forEach((w,j)=>K.path(ctx,{points:[[x-v.w/2+16,y-32+j*21],[x-v.w/2+16+w,y-32+j*21]],
          stroke:active?C.amber:C.blueLt,width:5}));
      });
    });
    if(t>=4.4&&t<5.4)M.arrival(ctx,F.seg(t,4.4,5.4),{x:1000,y:500,w:240,h:125},{color:C.amber,width:5});
    H.note(ctx,o,note);
  });}
  K.register('aihCoverLetters',{draw},{prefix:'aih'});
})();
