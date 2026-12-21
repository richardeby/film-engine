/* Two randomized prices, identical tickets, and the paper's two season halves.
   Schematic buyers and ticket travel; measured averages, S001-S012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const BASE=574,SCALE=54,W=76;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,fn)=>H.part(ctx,o,id,kind,fn);
    const text=(id,name,x,y,extra={})=>part(id,'label',hot=>{
      ctx.save();ctx.font=F.font(extra.size||36,500);
      const squeeze=Math.min(1,(extra.width||Infinity)/ctx.measureText(name).width);
      ctx.translate(x,y);ctx.scale(squeeze,1);
      H.text(ctx,name,0,0,{...extra,color:hot||extra.color||C.text});ctx.restore();
    });
    const fit=(full,short,width)=>{ctx.save();ctx.font=F.font(36,500);const name=ctx.measureText(full).width<=width?full:short;ctx.restore();return name;};
    H.title(ctx,o,'Sunk cost fallacy');
    H.stage(ctx,o,t<2.8?'1. Prices set at random at the window':t<4?'2. Same plays ahead, same tickets':
      t<7.6?'3. First five plays':t<9?'4. Paid more, used more':t<12.6?'5. Last five plays: the gap faded':
      fit("What was paid is gone: only what's ahead counts",'Past payment is gone; only ahead counts',1152));
    text('early-name','first five',310,190,{align:'center',color:C.textDim});
    text('late-name','last five',970,190,{align:'center',color:C.textDim});
    part('season','season',hot=>{
      K.path(ctx,{points:[[80,227],[1200,227]],stroke:hot||C.blue,width:4});
      K.path(ctx,{points:[[640,207],[640,252]],stroke:hot||C.textDim,width:3});
    });
    for(let i=0;i<10;i++)text('play-'+(i+1),String(i+1),90+i*123,239,{align:'center'});
    const season=t<9?4*F.seg(t,4,7.6):4+5*F.seg(t,9,12.6);
    part('season-marker','cursor',hot=>{
      const x=90+123*season;
      K.path(ctx,{points:[[x-24,252],[x+24,252]],stroke:hot||(t>=4&&t<12.6&&!(t>=7.6&&t<9)?C.amber:C.blueLt),width:7});
    });
    part('window','ticket-window',hot=>{
      K.box(ctx,{x:570,y:147,w:140,h:49,radius:6,fill:C.navy,stroke:hot||C.blueLt,width:3});
      K.path(ctx,{points:[[580,184],[700,184]],stroke:hot||C.textDim,width:4});
    });
    part('die','randomizer',hot=>{
      ctx.save();ctx.translate(750,171);ctx.rotate(Math.PI*2*F.smooth(F.seg(t,.6,1.6)));
      K.box(ctx,{x:-20,y:-20,w:40,h:40,radius:6,fill:C.navy,stroke:hot||(t>=.6&&t<1.6?C.amber:C.blueLt),width:3});
      [[-10,-10],[0,0],[10,10]].forEach(([x,y])=>K.marker(ctx,{x,y,rx:3,fill:hot||C.text}));ctx.restore();
    });
    part('lane-divider','divider',hot=>K.path(ctx,{points:[[640,281],[640,620]],stroke:hot||C.blue,width:3}));
    text('scale-name','tickets used per buyer',64,657,{color:C.textDim});
    part('shared-axis','scale',hot=>{
      K.path(ctx,{points:[[50,BASE-5*SCALE],[50,BASE]],stroke:hot||C.blue,width:2});
      [0,5].forEach(n=>K.path(ctx,{points:[[44,BASE-n*SCALE],[58,BASE-n*SCALE]],stroke:hot||C.blueLt,width:2}));
    });
    text('scale-high','5',37,BASE-5*SCALE+13,{align:'right',color:C.textDim});
    text('scale-low','0',37,BASE+12,{align:'right',color:C.textDim});
    M.comparison(ctx,t,{start:.6,end:13.4,steps:1000,ease:'linear',
      setting:{label:'Random price after choosing to buy',values:[15,8]},
      sample:(step,price)=>(price===15?4.11:3.29)*F.seg(.6+12.8*step/1000,4,7.6),
      drawCopy(c,s){
        const b=s.index===1,id=b?'b':'a',dx=b?610:0,clock=.6+12.8*s.year/1000;
        text(id+'-setting',b?'Paid $8 (random $7 off)':'Paid $15 (full price)',b?1216:64,285,{align:b?'right':'left',width:340});
        part(id+'-buyer','buyer',hot=>{
          K.marker(c,{x:111+dx,y:444,rx:28,fill:hot||C.textDim});
          K.box(c,{x:77+dx,y:484,w:68,h:84,radius:23,fill:hot||C.blueLt});
          K.path(c,{points:[[91+dx,563],[83+dx,612],[65+dx,612]],stroke:hot||C.textDim,width:13});
          K.path(c,{points:[[131+dx,563],[143+dx,612],[162+dx,612]],stroke:hot||C.textDim,width:13});
          K.path(c,{points:[[134+dx,501],[159+dx,527],[181+dx,527]],stroke:hot||C.textDim,width:12});
        });
        part(id+'-scale','scale',hot=>{
          K.path(c,{points:[[307+dx,BASE-5*SCALE],[307+dx,BASE],[597+dx,BASE]],stroke:hot||C.blue,width:2});
          for(let n=0;n<=5;n++)K.path(c,{points:[[301+dx,BASE-SCALE*n],[307+dx,BASE-SCALE*n]],stroke:hot||C.blueLt,width:2});
        });
        const open=F.smooth(F.seg(clock,2.8,4)),bookX=140+dx,bookY=470;
        part(id+'-book','ticket-booklet',hot=>{
          K.box(c,{x:bookX,y:bookY,w:156,h:112,radius:7,fill:C.navy,stroke:hot||C.blueLt,width:3});
          K.path(c,{points:[[bookX+7,bookY+6],[bookX+7,bookY+106]],stroke:hot||C.blue,width:3});
        });
        for(let j=0;j<10;j++){
          const half=Math.floor(j/5),column=j%5,start=half?9:4;
          const at=start+Math.floor(column/2)*1.2,travel=F.smooth(F.seg(clock,at,at+1.2));
          const bx=bookX+10+column*29,by=bookY+10+half*48;
          const x=(half?550:350)+dx,targetX=x-26+column*7;
          const [sx,sy]=M.moverPoint([[bx,by],[bx,by-25],[targetX,by-25],[targetX,BASE-48-half*44]],travel);
          part(id+'-stub-'+j,'ticket-stub',hot=>{
            K.box(c,{x:sx,y:sy,w:24,h:40,radius:3,fill:hot||(t>=at&&t<at+1.2?C.amber:C.blueLt),stroke:null});
            K.path(c,{points:[[sx+3,sy+28],[sx+21,sy+28]],stroke:C.navy,width:2,dash:[3,3]});
          });
        }
        part(id+'-cover','booklet-cover',hot=>{
          const [x,y]=M.moverPoint([[bookX,bookY],[bookX,bookY+112]],open);
          K.box(c,{x,y,w:156,h:112*(1-open)+3,radius:6,fill:C.navy,stroke:hot||(t>=2.8&&t<4?C.amber:C.blueLt),width:3});
          if(open<.8)K.path(c,{points:[[x+17,y+17],[x+17,y+Math.max(18,95*(1-open))]],stroke:hot||C.blue,width:2,dash:[5,5]});
        });
        part(id+'-price','price-tag',hot=>{
          const q=F.smooth(F.seg(clock,1.6,2.8));
          const [x,y]=M.moverPoint(b?[[680,171],[764,171],[764,400],[220+dx,400],[220+dx,462]]:[[600,171],[520,171],[520,274],[452,274],[452,400],[220,400],[220,462]],q);
          const color=hot||(t>=1.6&&t<2.8?C.amber:H.mix(C.text,C.textDim,F.seg(clock,12.6,13.4)));
          K.box(c,{x:x-43,y:y-24,w:86,h:48,radius:6,fill:C.navy,stroke:color,width:3});
          H.text(c,b?'$8':'$15',x,y+13,{align:'center',color});
        });
        for(let h=0;h<2;h++){
          const x=(h?550:350)+dx,start=h?9:4,end=h?12.6:7.6;
          const value=h?(b?2.18:2.28)*F.seg(clock,start,end):s.value,active=t>=start&&t<end;
          part(id+'-'+h+'-bar','bar',hot=>{
            K.path(c,{points:[[x-W/2,BASE-5*SCALE],[x-W/2,BASE],[x+W/2,BASE],[x+W/2,BASE-5*SCALE]],stroke:hot||C.blue,width:2});
            if(value>0)K.box(c,{x:x-W/2,y:BASE-value*SCALE,w:W,h:value*SCALE,radius:0,fill:hot||(active?C.amber:C.blueLt)});
          });
          part(id+'-'+h+'-value','number',hot=>H.text(c,value===0?'0':value.toFixed(2),x,348,{align:'center',size:60,weight:600,color:hot||(active?C.amber:C.text)}));
          text(id+'-'+h+'-name',h?'last five':'first five',x,616,{align:'center',color:C.textDim,width:180});
        }
      },
      drawGap(c,s){
        const clock=.6+12.8*s.year/1000,q=F.smooth(F.seg(clock,7.6,9));
        const top=BASE-4.11*SCALE,bottom=BASE-3.29*SCALE,bx=906;
        const color=t>=9&&t<13.4?C.textDim:C.coral;
        part('early-gap','gap',hot=>{
          K.path(c,{points:[[388,top],[388+(bx-388)*q,top]],stroke:hot||color,width:2*q+.01,dash:[9,9]});
          K.path(c,{points:[[922,top],[bx,top],[bx,top+(bottom-top)*q],[922,top+(bottom-top)*q]],stroke:hot||color,width:12*q+.01});
        });
        part('early-gap-name','label',hot=>{
          K.path(c,{points:[[894,383],[894.01,383]],stroke:hot||color,width:.01});
          if(q===0)return;
          K.box(c,{x:592,y:359,w:302,h:44,radius:4,fill:C.navy});
          c.save();c.font=F.font(36,500);c.translate(602,391);c.scale(Math.min(1,282/c.measureText('about 0.8 tickets').width),1);
          H.text(c,'about 0.8 tickets',0,0,{color:hot||color});c.restore();
        });
        const late=F.smooth(F.seg(clock,11.4,12.6)),used=F.seg(clock,9,12.6);
        const lateTop=BASE-2.28*SCALE*used,lateBottom=BASE-2.18*SCALE*used;
        part('late-gap','gap',hot=>{
          K.path(c,{points:[[1120,lateTop],[1106,lateTop],[1106,lateTop+(lateBottom-lateTop)*late],[1120,lateTop+(lateBottom-lateTop)*late]],stroke:hot||C.textDim,width:3*late+.01});
          K.path(c,{points:[[1106,421],[1106,421+(lateTop-421)*late]],stroke:hot||C.textDim,width:2*late+.01});
        });
        part('late-gap-name','label',hot=>{
          K.path(c,{points:[[1106,411],[1106.01,411]],stroke:hot||C.textDim,width:.01});
          if(late===0)return;
          K.box(c,{x:1005,y:375,w:238,h:44,radius:4,fill:C.navy});
          c.save();c.font=F.font(36,500);c.translate(1010,407);c.scale(Math.min(1,228/c.measureText('no real gap').width),1);
          H.text(c,'no real gap',0,0,{color:hot||C.textDim});c.restore();
        });
      }
    });
    H.note(ctx,o,fit("Ohio University Theater, 1982-83: 54 buyers. The paper's averages.",fit("1982-83 theater: 54 buyers. The paper's averages.","Theater 1982-83: 54 buyers; paper's means",1152),1152));
  });}
  K.register('modelsSunkCost',{draw},{prefix:'models'});
})();
