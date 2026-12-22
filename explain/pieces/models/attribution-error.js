/* Assigned essay directions, one shared scale. Study average estimates;
   schematic readers and travel. Ledger F001-F010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const axis=n=>64+(n-10)*1152/60;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const text=(id,name,x,y,extra={})=>part(id,'label',hot=>{
      // Retain the caption's attachment point until its comparison beat.
      if(extra.wait){K.path(ctx,{points:[[x,y],[x+.01,y]],stroke:hot||C.textDim,width:.01});return;}
      ctx.save();ctx.font=F.font(extra.size||36,extra.weight||500);
      ctx.translate(x,y);ctx.scale(Math.min(1,(extra.width||Infinity)/ctx.measureText(name).width),1);
      H.text(ctx,name,0,0,{...extra,color:hot||extra.color||C.text});ctx.restore();
    });
    H.title(ctx,o,'Fundamental attribution error');
    H.stage(ctx,o,t<2.6?'1. The side was assigned':t<4.6?'2. Each reads an essay':
      t<8?'3. What does the writer think?':t<10.2?'4. Still about 21 points apart':
      '5. When writers chose: about 42');
    part('exam-card','instruction',hot=>K.box(ctx,{x:48,y:140,w:1184,h:92,radius:8,fill:C.navy,stroke:hot||C.blue,width:2}));
    text('exam-instruction','Both told: the exam question set the side',640,174,{align:'center',width:1100});
    text('discount-note','if fully discounted, both would meet',axis(22.9),655,
      {color:C.coral,width:880,wait:t<8});
    text('estimate-question','What does the writer really think?',640,216,{align:'center',width:660});
    part('shared-scale','scale',hot=>{
      K.path(ctx,{points:[[64,506],[1216,506]],stroke:hot||C.blueLt,width:3});
      [64,1216].forEach(x=>K.path(ctx,{points:[[x,494],[x,518]],stroke:hot||C.blueLt,width:3}));
    });
    text('scale-low','10',64,544,{color:C.textDim});
    text('scale-high','70',1216,544,{align:'right',color:C.textDim});
    text('against-end','writer strongly against',64,582,{color:C.textDim,width:500});
    text('for-end','writer strongly for',1216,582,{align:'right',color:C.textDim,width:430});
    M.comparison(ctx,t,{start:.6,end:12.6,steps:1000,ease:'linear',
      setting:{label:'Essay direction; both sides assigned',values:['for','against']},
      sample:(step,side)=>side==='for'?44.1:22.9,
      drawCopy(c,s){
        const a=s.index===0,id=a?'a':'b',clock=s.t;
        // AGAINST stands on the left, like its end of the scale.
        const reader=a?840:170,essay=a?1080:420;
        text(id+'-setting',a?'Essay argues for':'Essay argues against',a?800:470,260,{align:'center',width:350});
        part(id+'-reader','reader',hot=>{
          const x=reader;
          K.marker(c,{x,y:295,rx:31,fill:hot||C.textDim});
          K.box(c,{x:x-40,y:335,w:80,h:81,radius:24,fill:hot||C.blueLt});
          K.path(c,{points:[[x-23,410],[x-31,437],[x-48,437]],stroke:hot||C.textDim,width:14});
          K.path(c,{points:[[x+23,410],[x+31,437],[x+48,437]],stroke:hot||C.textDim,width:14});
          K.path(c,{points:[[x+33,352],[x+76,378],[essay-92,378]],stroke:hot||C.textDim,width:14});
        });
        part(id+'-essay','essay',hot=>{
          K.box(c,{x:essay-90,y:272,w:180,h:170,radius:6,fill:C.navy,stroke:hot||C.blueLt,width:3});
          const heading=a?'FOR':'AGAINST';
          c.save();c.font=F.font(44,500);c.translate(essay,320);c.scale(Math.min(1,168/c.measureText(heading).width),1);
          H.text(c,heading,0,0,{align:'center',size:44,color:hot||C.text});c.restore();
          [344,359].forEach(y=>K.path(c,{points:[[essay-68,y],[essay+68,y]],stroke:hot||C.blue,width:3}));
        });
        part(id+'-assignment','assignment-stamp',hot=>{
          const q=F.seg(clock,.6,1.9),[x,y]=M.moverPoint(a?[[1100,207],[1100,411],[1080,411]]:[[180,207],[180,411],[420,411]],q,{ease:F.smooth});
          const color=hot||(t>=.6&&t<1.9?C.amber:C.textDim);
          K.box(c,{x:x-128,y:y-22,w:256,h:44,radius:5,fill:C.navy,stroke:color,width:2});
          c.save();c.font=F.font(36,500);c.translate(x,y+12);c.scale(Math.min(1,240/c.measureText('side assigned').width),1);
          H.text(c,'side assigned',0,0,{align:'center',size:36,color});c.restore();
        });
        // The reading signal is transient and has no selectable part.
        const rq=F.seg(clock,2.6,4),[rx,ry]=M.moverPoint([[essay,351],[reader+60,351],[reader+60,295]],rq,{ease:F.smooth});
        E.parts.unowned(c,()=>K.path(c,{points:[[rx-45,ry],[rx+45,ry]],width:8,
          stroke:t>=2.6&&t<4?C.amber:C.blueLt}));
        const first=F.smooth(F.seg(clock,4.6,5.8)),second=F.smooth(F.seg(clock,5.8,7)),settle=F.smooth(F.seg(clock,7,8));
        const x=a?F.lerp(744,axis(44.1),first):F.lerp(562,axis(22.9),second);
        const y=F.lerp(a?F.lerp(330,490,second):F.lerp(330,490,first),506,settle);
        part(id+'-estimate','average-estimate',hot=>{
          const active=t>=4.6&&t<8,color=hot||(active?C.amber:C.blueLt);
          const mh=80+10*settle;
          K.box(c,{x:x-50,y:y-mh/2,w:100,h:mh,radius:16,fill:C.navy,stroke:color,width:4});
          const name=t<8?'?':s.value.toFixed(1),size=60;
          c.save();c.font=F.font(size,600);c.translate(x,y+20);
          c.scale(Math.min(1,92/c.measureText(name).width),1);
          H.text(c,name,0,0,{align:'center',size,weight:600,color:hot||(t>=4.6?C.amber:C.text)});c.restore();
        });
        text(id+'-tag',a?'for':'against',axis(a?44.1:22.9)+60,544,{color:C.textDim,width:190,wait:t<8});
        const g=F.seg(clock,10.2,11.4),from=axis(a?44.1:22.9),to=axis(a?59.6:17.4);
        const gx=F.lerp(from,to,F.smooth(g));
        part(id+'-chosen','chosen-reference',hot=>{
          const length=F.smooth(g)*5;
          K.path(c,{points:[[gx,506-length],[gx,506]],stroke:hot||C.textDim,width:1.5,dash:[2,2]});
        });
        text(id+'-chosen-value',a?'59.6':'17.4',gx,490,
          {align:'center',color:C.textDim,size:48,width:96,wait:t<11.4});
      },
      drawGap(c,s){
        const clock=s.t,left=axis(22.9),right=axis(44.1);
        const grow=F.seg(clock,8,9.2),cap=F.seg(clock,9.2,10.2),color=t>=8?C.coral:C.blue;
        part('assigned-gap','gap',hot=>{
          const x=F.lerp(left,right,F.smooth(grow));
          const h=8*F.smooth(grow);
          K.path(c,{points:[[left,610+h],[left,610],[x,610],[x,610+8*F.smooth(cap)]],stroke:hot||color,width:6});
        });
        text('assigned-gap-name','about 21 points',right+28,619,
          {color:C.coral,width:460,wait:t<8});
        const g=F.smooth(F.seg(clock,10.2,11.4)),q=F.smooth(F.seg(clock,11.4,12.6));
        const l=F.lerp(left,axis(17.4),g),r=F.lerp(right,axis(59.6),g);
        part('chosen-gap','reference-gap',hot=>{
          const extent=F.lerp(l,r,q);
          K.path(c,{points:[[l,449+2*q],[l,449],[extent,449],[extent,449+2*q]],stroke:hot||C.textDim,width:1.5});
        });
        text('chosen-gap-name','about 42',516,490,
          {align:'center',color:C.textDim,width:210,wait:t<11.4});
      }
    });
    if(o.labels)text('note','Duke University students, 1967: 51 readers, average estimates.',64,694,{color:C.textDim,width:1152});
  });}
  K.register('modelsAttributionError',{draw},{prefix:'models'});
})();
