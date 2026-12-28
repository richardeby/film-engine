/* Two views of one schematic recording. Only the picture clock can stall.
   The full rating scale carries the second experiment's means. V001-V010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[
    {label:'1. The light is changed'},
    {label:'2. The sound gets static'},
    {label:'3. The picture freezes, words go on'},
    {label:'4. Then viewers rate each person'}
  ];
  const screenWidth=440,stop=7.8,axis=562;
  const versions=[
    {name:'original',left:100,mean:6.91,tone:C.blueLt},
    {name:'altered',left:740,mean:6.35,tone:C.tealLt}
  ];
  const scoreX=value=>100+120*(value-1);
  function textWidth(c,text,size=36,weight=500){
    c.save();c.font=F.font(size,weight);
    const w=c.measureText(text).width;
    c.restore();return w;
  }
  function fitted(c,text,x,y,width,extra){
    c.save();c.font=F.font(extra.size||36,extra.weight||500);c.translate(x,y);
    c.scale(Math.min(1,width/c.measureText(text).width),1);
    H.text(c,text,0,0,extra);c.restore();
  }
  function symbol(c,x,y,diamond,r,fill,stroke,width){
    if(diamond)K.path(c,{points:[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],closed:true,fill,stroke,width});
    else K.marker(c,{x,y,rx:r,fill,stroke,width});
  }
  function speaker(c,x,clock,hot,picture){
    // A bent arm turns at the elbow. One full gesture takes the freeze interval.
    const angle=F.lerp(.06,1.78,.5-.5*Math.cos(F.TAU*(clock+.22)/3.4));
    const cx=x+244,ex=x+339,ey=327,hx=ex+72*Math.cos(angle),hy=ey-72*Math.sin(angle);
    const shirt=hot||picture(C.blue),skin=hot||picture(C.text);
    K.path(c,{points:[[cx,246],[cx,290]],stroke:skin,width:36});
    c.save();
    c.beginPath();
    c.moveTo(cx-88,358);
    c.bezierCurveTo(cx-84,300,cx-74,295,cx-23,281);
    c.quadraticCurveTo(cx,292,cx+23,281);
    c.bezierCurveTo(cx+70,294,cx+76,308,cx+80,358);
    c.closePath();c.fillStyle=shirt;c.fill();
    // Round the bend inside the sleeve as the forearm turns.
    c.beginPath();c.moveTo(cx+23,299);
    c.bezierCurveTo(cx+50,306,ex-34,309,ex-19,317);
    c.quadraticCurveTo(ex,ey,F.lerp(ex,hx,.36),F.lerp(ey,hy,.36));
    c.lineTo(hx,hy);c.strokeStyle=shirt;c.lineWidth=34;c.stroke();
    c.beginPath();c.moveTo(cx-23,281);c.quadraticCurveTo(cx,296,cx+23,281);
    c.strokeStyle=picture(C.blueLt);c.lineWidth=6;c.stroke();
    c.restore();
    K.marker(c,{x:cx,y:225,rx:44,ry:47,fill:skin});
    for(const dx of [-15,15])K.marker(c,{x:cx+dx,y:217,rx:4.5,fill:C.navy});
    K.marker(c,{x:cx,y:245,rx:11,ry:3+5*Math.pow(Math.sin(F.TAU*clock/.68),2),fill:C.navy});
    K.marker(c,{x:hx,y:hy,rx:18,ry:24,rotation:Math.PI/2-angle,fill:skin});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Same words, altered recording');
    M.transformation(ctx,o.clock,{duration:H.DURATION,hold:3.6,ease:'linear',stages,draw(c,s){
      const t=s.t,finished=t>=stop,play=Math.max(0,Math.min(t,stop)-.6),shift=20*play;
      const picture=color=>finished?H.mix(color,C.ink,.22):color;
      const part=(id,kind,paint)=>H.part(c,o,id,kind,paint);
      H.stage(c,o,t>=12.4?'Same words, slightly lower rating':stages[t<2.4?0:t<4.4?1:finished?3:2].label);
      versions.forEach(({name,left:x,tone},i)=>{
        const light=i*F.smooth(F.seg(t,.6,2.4)),noise=i*F.seg(t,2.4,4.4);
        const frozen=i===1&&t>=4.4&&!finished;
        part(name+'-screen','screen',hot=>{
          const wash=c.createLinearGradient(x,350,x+screenWidth,170);
          wash.addColorStop(0,picture(H.mix(C.indigo,C.tealDk,light)));
          wash.addColorStop(.56,picture(H.mix(C.dusk,C.teal,light)));
          wash.addColorStop(1,picture(H.mix(C.dusk,C.navy,light)));
          K.box(c,{x,y:154,w:screenWidth,h:206,radius:18,fill:wash,stroke:hot||(frozen?C.amber:picture(C.blueLt)),width:frozen?12:4});
        });
        part(name+'-person','figure',hot=>speaker(c,x,frozen?3.8:play,hot,picture));
        part(name+'-name','label',hot=>{
          K.box(c,{x:x+12,y:169,w:180,h:54,radius:12,fill:C.ink});
          symbol(c,x+33,196,i,12,hot||tone,null,0);
          fitted(c,name,x+54,208,130,{color:hot||C.text});
        });
        part(name+'-sound','wave',hot=>{
          const points=[];
          for(let u=0;u<=screenWidth;u+=2.5){
            const z=u+shift,rough=F.smooth(F.seg(noise*(screenWidth+20),u,u+20));
            const voice=(8+6*Math.sin(z*.051))*Math.sin(z*.23);
            const staticWave=13*Math.sin(z*.96)+5*Math.sin(z*.57);
            points.push([x+u,387+F.lerp(voice,staticWave,rough)]);
          }
          K.path(c,{points,stroke:hot||(noise>0&&noise<1?C.amber:C.blueLt),width:4});
        });
        // A complete phrase travels inside each strip without trimming a block.
        part(name+'-words','words',hot=>{
          let pen=x+172-shift;
          for(const w of [32,54,26,46,42]){
            K.box(c,{x:pen,y:417,w,h:14,radius:4,fill:hot||C.text});
            pen+=w+10;
          }
        });
      });
      for(const [text,y] of [['sound',398],['words',436]]){
        part(text+'-label','label',hot=>H.text(c,text,640,y,{align:'center',color:hot||C.textDim}));
      }
      const gap=F.smooth(F.seg(t,11.4,12.4)),end=scoreX(versions[0].mean);
      part('scale','scale',hot=>{
        K.path(c,{points:[[100,axis],[1180,axis]],stroke:hot||C.blueLt,width:5,cap:'butt'});
        for(let n=1;n<=10;n++)K.path(c,{points:[[scoreX(n),axis-8],[scoreX(n),axis+8]],stroke:hot||C.blueLt,width:5});
        if(gap>0)K.path(c,{points:[[end,axis],[F.lerp(end,scoreX(versions[1].mean),gap),axis]],
          stroke:C.coral,width:hot?20:13,cap:'butt'});
      });
      // Leave room for the descending diamond and, in wider type, the lower mean.
      const low='1 never hire',high='certainly hire 10',altered=versions[1],diamond=scoreX(altered.mean);
      const labelLeft=diamond-40-textWidth(c,altered.mean.toFixed(2),48,600)-16-textWidth(c,altered.name);
      const endY=100+textWidth(c,low)+24<labelLeft&&1180-textWidth(c,high)>diamond+46?654:662;
      for(const [id,text,x,align] of [['low',low,100,'left'],['high',high,1180,'right']]){
        part(id,'label',hot=>H.text(c,text,x,endY,{align,color:hot||C.textDim}));
      }
      versions.forEach(({name,left,mean,tone},i)=>{
        const landed=t>=(i?11.4:9.6),q=landed?1:H.sub(F.seg(t,stop,11.4),i,2);
        const home=[left+screenWidth/2,471],target=[scoreX(mean),axis+(i?31:-28)];
        // The diamond descends past the first result before turning under the line.
        const route=i?F.sample([home,[949,538],[902,572],[831,589],target]):[home,target];
        const [x,y]=M.moverPoint(route,q);
        part(name+'-rating','mark',hot=>{
          const color=hot||tone;
          if(landed)K.path(c,{points:[[x,y],[x,axis]],stroke:color,width:5});
          symbol(c,x,y,i,i?20:18,color,color,hot?7:4);
          if(landed){
            const base=i?616:499,right=i?x-40:x+90,value=mean.toFixed(2);
            const width=textWidth(c,value,48,600);
            H.text(c,name,right-width-16,base,{align:'right',color:hot||C.text});
            H.text(c,value,right,base,{align:'right',size:48,weight:600,color});
          }
        });
      });
    }});
    H.note(ctx,o,'Averages, 96 viewers. Each saw one version per person.',700);
  });}
  K.register('hiringVideoQuality',{draw},{prefix:'hiring'});
})();
