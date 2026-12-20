/* One shouted task, two told conditions. The silent pseudogroup isolates
   effort loss. Study means, not a prediction for every person; L001-L014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    const part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    const fit=(full,short,width)=>{
      ctx.save();ctx.font=F.font(36,500);
      const text=ctx.measureText(full).width<=width?full:short;ctx.restore();return text;
    };
    const backed=(id,text,x,y,extra={})=>part(id,'label',hot=>{
      ctx.save();ctx.font=F.font(36,500);const m=ctx.measureText(text);ctx.restore();
      const w=m.width,up=m.actualBoundingBoxAscent??29,down=m.actualBoundingBoxDescent??7;
      K.box(ctx,{x:extra.align==='right'?x-w-8:x-8,y:y-up,w:w+16,h:up+down,radius:3,fill:C.navy});
      H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.textDim});
    });
    H.title(ctx,o,'Social loafing');
    const stage=t<3?'1. Blindfold, headphones, noise':t<5?'2. Same student, one thing changed':
      t<9.6?'3. He shouts as hard as he can':t<12.4?'4. The gap is effort, not teamwork':
      'Nobody else shouted: he just tried less';
    H.stage(ctx,o,fit(stage,t<3?'1. Same masking noise':t<5?'2. Only the told group changes':
      t<9.6?'3. Same instruction: shout hard':t<12.4?'4. The gap is lost effort':'Nobody else shouted; less effort',1152));
    part('shared-scale','scale',hot=>{
      K.path(ctx,{points:[[64,310],[1232,310]],stroke:hot||C.blueLt,width:2,dash:[10,8]});
      K.path(ctx,{points:[[64,640],[1232,640]],stroke:hot||C.blueLt,width:2});
    });
    backed('scale-name',fit('100% = effort alone','100% effort',440),32,310);
    backed('silent-name',fit('not actually shouting','not shouting',426),660,658);
    label('zero','0',64,625,{color:C.textDim});
    backed('noise-name','noise',150,448,{align:'right'});
    M.comparison(ctx,t,{start:.6,end:13.6,steps:1000,ease:'linear',
      setting:{label:'What he is told',values:['alone','five others']},
      sample:(step,setting)=>(setting==='alone'?100:74)*F.seg(.6+13*step/1000,5,9.6),
      drawCopy(c,s){
        const b=s.index===1,id=b?'b':'a',dx=b?640:0,clock=.6+13*s.year/1000;
        label(id+'-setting',fit(b?'Told: 5 others shouting too':'Told: shouting alone',b?'Told: 5 others too':'Told: alone',544),b?672:64,184);
        if(b)for(let i=0;i<5;i++)part('believed-'+(i+1),'silent-person',hot=>{
          const [x,y,height]=[[678,360,140],[756,350,140],[978,485,130],[1050,485,140],[748,485,140]][i];
          const lit=F.smooth(F.seg(clock,3+i*.2,4.2+i*.2));
          const dimPulse=Math.sin(Math.PI*F.seg(clock,12.4,13.6));
          const color=hot||(t>=3&&t<5?H.mix(C.blue,C.amber,lit):H.mix(C.blue,C.blueLt,.65+.3*dimPulse));
          // Full neutral profiles, separate from the actual student and apparatus.
          // The dashed people have no mouth mark or sound path.
          const outline=points=>K.path(c,{points:points.map(([px,py])=>[x+(px-224)*height/260,y+py*height/260]),stroke:color,width:3,dash:[8,6]});
          outline([[172,260],[178,173],[192,151],[204,141],[204,113],[190,97],[186,61],[195,34],[218,17],[246,17],[264,32],[270,57],[285,73],[272,80],[274,96],[264,109],[239,118],[239,142],[262,161],[277,201],[281,260],[172,260]]);
          outline([[222,168],[230,210],[261,222]]);
          outline([[201,222],[201,260]]);
        });
        part(id+'-student','student',hot=>{
          // Identical neutral young male profile, 260 pixels tall, in both lanes.
          const sy=y=>370+(y-377)*260/234;
          const path=(points,fill=null,width=3)=>K.path(c,{points:points.map(([x,y])=>[x+dx+20,sy(y)]),closed:!!fill,fill,stroke:hot||C.blueLt,width});
          path([[161,611],[168,529],[182,501],[195,491],[195,469],[184,453],[180,420],[187,395],[211,378],[242,378],[263,392],[271,419],[287,435],[274,441],[278,455],[269,469],[239,477],[239,494],[265,513],[279,550],[283,611]],C.navy);
          path([[188,397],[204,380],[239,380],[260,394],[263,407],[231,398],[214,412],[190,419]],C.blue);
          path([[184,422],[268,416],[271,434],[185,442]],C.blueLt,2);
          path([[179,432],[178,406],[187,386],[205,377],[221,378]],null,8);
          K.box(c,{x:190+dx,y:sy(422),w:27,h:52,radius:9,fill:C.navy,stroke:hot||C.text,width:4});
          path([[269,450],[279,450]],null,5);
          path([[222,519],[231,560],[264,573]],null,4);
          path([[198,573],[198,611]],null,3);
        });
        // Retained wavefronts travel on shared sampled paths, never from the five outlines.
        for(let i=0;i<2;i++)part(id+'-noise-'+(i+1),'noise-wave',hot=>{
          const at=.6+i*1.2,q=F.seg(clock,at,at+1.2);
          const [x,y]=M.moverPoint([[174+i*16+dx,400],[174+i*16+dx,446]],q,{ease:F.smooth});
          const active=t>=at&&t<at+1.2;
          const h=t<3?36:17;
          K.path(c,{points:[[x-10,y-h],[x+8,y-h/2],[x-8,y],[x+10,y+h/2],[x-7,y+h]],stroke:hot||(active?C.amber:(t<3?C.blueLt:C.blue)),width:t<3?4:2});
        });
        for(let i=0;i<3;i++)part(id+'-shout-'+(i+1),'sound-wave',hot=>{
          const at=5+(2-i)*1.4,q=F.seg(clock,at,at+1.4);
          const [x,y]=M.moverPoint([[322+i*36+dx,455],[412+i*30+dx,455]],q,{ease:F.smooth});
          const r=30,points=Array.from({length:17},(_,j)=>{
            const a=-.85+j*1.7/16;return [x+Math.cos(a)*r,y+Math.sin(a)*r];
          });
          K.path(c,{points,stroke:hot||(t>=5&&t<9.6?C.amber:C.blueLt),width:4});
        });
        part(id+'-meter','meter',hot=>{
          K.box(c,{x:512+dx,y:310,w:90,h:330,radius:0,fill:C.navy,stroke:hot||C.textDim,width:3});
          const h=330*s.value/100;
          // The physical zero mark remains when the growing interior is empty.
          K.path(c,{points:[[517+dx,636],[597+dx,636]],stroke:hot||C.blueLt,width:3});
          if(h>0)K.box(c,{x:517+dx,y:640-h,w:80,h,radius:0,fill:hot||(t>=5&&t<9.6?C.amber:C.blueLt)});
        });
        part(id+'-effort','readout',hot=>H.text(c,Math.round(s.value)+'%',557+dx,295,
          {align:'center',size:60,weight:600,color:hot||(t>=5&&t<9.6?C.amber:C.text)}));
      },
      drawGap(c,s){
        const clock=.6+13*s.year/1000,down=F.smooth(F.seg(clock,9.6,11)),cap=F.smooth(F.seg(clock,11,12.4));
        const y=313+82.8*down,color=t<9.6?C.textDim:C.coral;
        part('effort-gap','bracket',hot=>{
          K.path(c,{points:[[1143,310],[1118,310],[1118,y],[1118+25*cap,y]],stroke:hot||color,width:4});
        });
        part('gap-leader','leader',hot=>{
          K.path(c,{points:[[1107,337],[1118,337]],stroke:hot||color,width:2});
        });
        const gapName=t<=9.6?'less effort':Math.max(1,Math.round(26*down))+' points less effort';
        backed('gap-name',fit(gapName,gapName.replace('points less effort','points less'),470),1098,345,{align:'right',color});
      }
    });
    H.note(ctx,o,fit('1979 lab study: 36 male students, shouting alone in fact.',
      '1979 lab: 36 men; all shout alone.',1152));
  });}
  K.register('workpsychSocialLoafing',{draw},{prefix:'workpsych'});
})();
