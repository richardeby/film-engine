/* One Pacific cross-section, two wind settings, one comparison clock.
   Shapes and timing are schematic; the final number is a relative index.
   Ocean ledger N001-N014. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const L=116,R=918,MX=986,MW=210;
  // The shared comparison samples one continuous teaching clock; unnumbered interpolation
  // describes a teaching sequence, never monthly observations.
  const sample=(step,weak)=>{const t=2+12*step/1000;return weak==='weak'?
    .4*F.seg(t,2,4.8)+.7*F.seg(t,5,7.8)+1.2*F.seg(t,11,13.8):0;};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    ctx.save();ctx.font=F.font(44,500);
    const title=ctx.measureText('El Niño: the same ocean, weaker winds').width<=1152?
      'El Niño: the same ocean, weaker winds':'El Niño: weaker Pacific winds';
    ctx.restore();
    ctx.save();ctx.font=F.font(56,500);
    const finalIndex=ctx.measureText('+2.3 °C').width<=280?'+2.3 °C':'+2.3°C';
    ctx.restore();
    ctx.save();ctx.font=F.font(36,500);
    const areaName=ctx.measureText('Niño-3.4 area').width<=260?'Niño-3.4 area':'Niño-3.4';
    ctx.restore();
    H.title(ctx,o,title);
    H.stage(ctx,o,t<2?"The El Niño year's trade winds weaken":t<5?'1. Warm water spreads back east':
      t<8?'2. Less cold water wells up':t<11?'3. The rain follows the warm water':
      t<14?'4. A warmer east weakens the winds more':'El Niño: the east Pacific runs warm');
    M.comparison(ctx,t,{start:2,end:14,steps:1000,ease:'linear',
      setting:{label:'trade winds',values:['strong','weak']},sample,
      drawCopy(c,s){
        const weak=s.settingValue==='weak',id=weak?'nino':'normal',dy=weak?270:0;
        const clock=2+12*s.year/1000;
        const opening=weak?F.seg(t,.3,2):0;
        const spread=weak?F.seg(clock,2,4.8):0;
        const reduced=weak?F.seg(clock,5,7.8):0;
        const rain=weak?F.seg(clock,8,10.8):0;
        const feedback=weak?F.seg(clock,11,13.8):0;
        const left=F.lerp(220,228,spread)+dy,right=F.lerp(234,232,spread)+dy;
        const middle=F.lerp(280,285,spread)+dy;
        const west=F.lerp(335,286,spread)+dy,east=F.lerp(252,284,spread)+dy;
        H.part(c,o,id+'-name','label',hot=>H.text(c,weak?'El Niño year':'Normal year',64,174+dy,{color:hot||C.text}));
        H.part(c,o,id+'-setting','label',hot=>H.text(c,weak?'trade winds weaken':'strong trade winds',440,174+dy,{color:hot||C.textDim}));
        H.part(c,o,id+'-cold','water',hot=>K.path(c,{points:[[L,left],[R,right],[R,374+dy],[L,374+dy]],closed:true,fill:hot||C.blue,stroke:null}));
        H.part(c,o,id+'-warm','water',hot=>K.path(c,{points:[[L,left],[R,right],[R,east],[400,middle],[L,west]],closed:true,
          fill:hot||H.mix(C.amber,C.amberCore,.22),stroke:null}));
        H.part(c,o,id+'-east-surface','water',hot=>K.path(c,{points:[[L+.55*(R-L),F.lerp(left,right,.55)],
          [R,right],[R,right+10],[L+.55*(R-L),F.lerp(left,right,.55)+10]],closed:true,
          fill:hot||H.mix(H.mix(C.amber,C.amberCore,.22),C.amber,.42*reduced),stroke:null}));
        H.part(c,o,id+'-surface','boundary',hot=>K.path(c,{points:[[L,left],[R,right]],stroke:hot||C.textDim,width:2}));
        H.part(c,o,id+'-thermocline','boundary',hot=>K.path(c,{points:[[L,west],[400,middle],[R,east]],stroke:hot||C.amberCore,width:3}));
        H.part(c,o,id+'-land','land',hot=>{
          K.path(c,{points:[[64,204+dy],[L,left],[L,374+dy],[64,374+dy]],closed:true,fill:hot||C.tealDk,stroke:C.teal,width:2});
          K.path(c,{points:[[R,right],[960,214+dy],[960,374+dy],[R,374+dy]],closed:true,fill:hot||C.tealDk,stroke:C.teal,width:2});
        });
        H.part(c,o,id+'-winds','wind',hot=>{
          const len=166-78*opening-34*feedback;
          [800,934].forEach(x=>K.path(c,{points:[[x,201+dy],[x-len,201+dy]],stroke:hot||C.textDim,
            width:8-4*opening-feedback,arrow:true,head:19-5*opening-2*feedback,headStyle:'open'}));
          // Integrate the two linear slowdowns exactly, so scrubbing never
          // changes phase or jumps a streak when its speed changes. The last
          // two seconds retain the complete finished comparison.
          const air=Math.min(t,14),a=F.clamp((air-.3)/1.7),b=F.clamp((air-11)/2.8);
          const travel=140*air-(weak?116*(.85*a*a+Math.max(0,air-2))+
            12*(1.4*b*b+Math.max(0,air-13.8)):0);
          // Periodic dashes cross the air-band edge without an opacity change.
          for(let i=-1;i<4;i++){
            const phase=((travel%70)+70)%70;
            const [x,y]=M.moverPoint([[724+70*i,220+dy],[654+70*i,220+dy]],phase/70);
            const from=Math.max(724,x),to=Math.min(934,x+44);
            if(to>from)K.path(c,{points:[[from,y],[to,y]],stroke:hot||C.textDim,width:4});
          }
        });
        H.part(c,o,id+'-upwelling','upwelling',hot=>{
          const bottom=328+dy,top=F.lerp(233,278,reduced)+dy;
          K.path(c,{points:[[890,bottom],[890,top]],stroke:hot||C.blueLt,width:F.lerp(12,6,reduced),
            arrow:true,head:F.lerp(25,17,reduced),headStyle:'open'});
        });
        H.part(c,o,id+'-rain','cloud',hot=>{
          const [x,y]=M.moverPoint([[180,211+dy],[630,211+dy]],rain);
          K.box(c,{x:x-80,y:y-6,w:160,h:24,radius:12,fill:hot||C.textDim});
          K.marker(c,{x:x-30,y:y-8,rx:30,ry:19,fill:hot||C.textDim});
          K.marker(c,{x:x+20,y:y-10,rx:38,ry:20,fill:hot||C.textDim});
          [-54,-18,18,54].forEach(dx=>K.path(c,{points:[[x+dx,y+26],[x+dx-8,y+43]],stroke:hot||C.blueLt,width:5}));
        });
        H.part(c,o,id+'-nino-area','region',hot=>{
          const x=L+.55*(R-L),end=L+.8*(R-L),a=F.lerp(left,right,.55)-5,b=F.lerp(left,right,.8)-5;
          K.path(c,{points:[[x,a],[end,b],[end,b+25],[x,a+25]],closed:true,stroke:hot||C.text,width:2,dash:[7,6]});
        });
        H.part(c,o,id+'-index-bar','bar',hot=>{
          K.box(c,{x:MX,y:304+dy,w:MW,h:28,radius:0,fill:C.navy,stroke:hot||C.blueLt,width:2});
          if(s.value>0)K.box(c,{x:MX+2,y:306+dy,w:(MW-4)*s.value/3,h:24,radius:0,
            fill:hot||(t>=14?C.coral:C.amber)});
        });
      },
      drawGap(c){
        H.part(c,o,'index-scale','scale',hot=>{
          K.path(c,{points:[[MX,470],[MX+MW,470]],stroke:hot||C.blueLt,width:2});
          for(let n=0;n<=3;n++)K.path(c,{points:[[MX+MW*n/3,464],[MX+MW*n/3,476]],stroke:hot||C.blueLt,width:2});
        });
        for(let n=0;n<=3;n++)H.part(c,o,'index-tick-'+n,'label',hot=>H.text(c,String(n),MX+MW*n/3,452,{align:'center',color:hot||C.textDim}));
        H.part(c,o,'index-gap','label',hot=>H.text(c,t>=14?finalIndex:'index gap',1216,528,
          {align:'right',size:t>=14?56:36,color:hot||(t>=14?C.coral:C.textDim)}));
      }});
    [['asia','Asia',128,298,'left'],['south-america','South America',906,367,'right'],
      ['thermocline-name','thermocline',140,367,'left'],['upwelling-name','cold water wells up',848,331,'right'],
      ['area-name',areaName,520,262,'right'],['normal-index-name','normal',1216,365,'right']].forEach(([id,text,x,y,align])=>
      H.part(ctx,o,id,'label',hot=>H.text(ctx,text,x,y,{align,color:hot||(['area-name','asia'].includes(id)?C.navy:['thermocline-name','upwelling-name','south-america'].includes(id)?C.text:C.textDim)})));
    H.part(ctx,o,'index-name','label',hot=>H.text(ctx,'Niño-3.4 index, °C',1216,407,{align:'right',color:hot||C.textDim}));
    H.part(ctx,o,'thermocline-leader','leader',hot=>K.path(ctx,{points:[[180,338.2],[180,322.6]],stroke:hot||C.amberCore,width:2}));
    H.part(ctx,o,'upwelling-leader','leader',hot=>K.path(ctx,{points:[[848,310],[890,274]],stroke:hot||C.blueLt,width:2}));
    H.part(ctx,o,'area-leader','leader',hot=>K.path(ctx,{points:[[520,244],[557,244]],stroke:hot||C.textDim,width:2}));
    ctx.save();ctx.font=F.font(36,500);
    const note=['Not to scale. +2.3 °C: NOAA index, Nov 2026.',
      'Not to scale. NOAA index +2.3 °C, Nov 2026.',
      'Schematic. NOAA index +2.3 °C, Nov 2026.'].find(s=>ctx.measureText(s).width<=1152);
    ctx.restore();
    H.note(ctx,o,note);
  });}
  K.register('oceanElNino',{draw});
})();
