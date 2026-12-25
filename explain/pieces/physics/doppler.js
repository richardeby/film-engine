/* Sound-wave comparison. Circle centers are emission positions in still air.
   Physics ledger D001-D011. Speeds, distances and counts are schematic.
   sample(elapsedSeconds,moving) is pure; elapsedSeconds clamps to 0..5.8. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const PERIOD=1.45,WINDOW=5.8,SPEED=102/PERIOD,LEFT=130,RIGHT=1150;
  function sample(elapsedSeconds=0,moving=false){
    const elapsed=K.number(elapsedSeconds,{min:0,max:WINDOW}),velocity=moving?SPEED/3:0;
    const origin=moving?538:640,circles=[];
    // A finite history longer than any wave that can intersect these panels.
    // Earlier waves have already passed both listeners and the whole panel.
    for(let n=-24;n<=3;n++){
      const emittedAt=(n+.5)*PERIOD;
      if(emittedAt>elapsed)continue;
      const x=origin+velocity*emittedAt,radius=SPEED*(elapsed-emittedAt);
      circles.push({emission:n,emittedAt,x,radius,
        leftAt:emittedAt+Math.abs(LEFT-x)/SPEED,
        rightAt:emittedAt+Math.abs(RIGHT-x)/SPEED});
    }
    const crossings={};
    for(const side of ['left','right'])crossings[side]=circles.map(w=>w[side+'At'])
      .filter(at=>at>0&&at<=WINDOW).sort((a,b)=>a-b);
    const counts=Object.fromEntries(Object.entries(crossings).map(([side,times])=>
      [side,times.filter(at=>at<=elapsed).length]));
    return {elapsed,sourceX:origin+velocity*elapsed,velocity,speed:SPEED,period:PERIOD,circles,crossings,counts};
  }
  function listener(c,o,id,x,y,facing){
    H.part(c,o,id,'person',hot=>{
      K.marker(c,{x,y,rx:20,fill:C.navy,stroke:hot||C.text,width:4});
      K.path(c,{points:[[x+facing*17,y-8],[x+facing*26,y],[x+facing*17,y+5]],
        stroke:hot||C.text,width:4});
      K.path(c,{points:[[x,y+22],[x,y+43],[x-18,y+65]],stroke:hot||C.text,width:8,cap:'round'});
      K.path(c,{points:[[x,y+43],[x+18,y+65]],stroke:hot||C.text,width:8,cap:'round'});
      K.path(c,{points:[[x-19,y+39],[x,y+28],[x+19,y+39]],stroke:hot||C.text,width:6,cap:'round'});
      K.marker(c,{x,y,rx:4,fill:hot||C.text});
    });
  }
  function lane(c,o,moving,clock){
    const id=moving?'moving':'parked',top=moving?410:150,y=top+122.5,start=moving?6.7:.6;
    const s=sample(clock-start,moving);
    H.part(c,o,id+'-panel','region',hot=>K.box(c,{x:40,y:top,w:1200,h:245,radius:18,
      fill:C.navy,stroke:hot||C.blue,width:hot?4:2}));
    H.part(c,o,id+'-waves','field',hot=>{
      c.save();c.beginPath();F.rrect(c,42,top+2,1196,241,16);c.clip();
      s.circles.forEach(w=>K.marker(c,{x:w.x,y,rx:w.radius,fill:null,stroke:hot||C.amber,width:hot?5:3}));
      c.restore();
    });
    H.part(c,o,id+'-siren','source',hot=>{
      const x=s.sourceX;
      K.box(c,{x:x-55,y:y+12,w:110,h:42,radius:8,fill:C.textDim,stroke:hot||C.text,width:3});
      K.box(c,{x:x+17,y:y+19,w:26,h:18,radius:3,fill:C.navy,stroke:hot||C.text,width:2});
      K.marker(c,{x:x-32,y:y+56,rx:11,fill:C.navy,stroke:hot||C.text,width:3});
      K.marker(c,{x:x+33,y:y+56,rx:11,fill:C.navy,stroke:hot||C.text,width:3});
      K.box(c,{x:x-11,y:y-7,w:22,h:19,radius:5,fill:hot||C.amber,stroke:hot||C.amberCore,width:2});
    });
    [['left',LEFT,1],['right',RIGHT,-1]].forEach(([side,x,facing])=>{
      listener(c,o,id+'-'+side+'-listener',x,y,facing);
      const at=s.crossings[side].filter(a=>a<=s.elapsed).at(-1);
      // Arrival emphasis shares the exact analytic circle/ear intersection.
      if(clock>=start&&clock<start+WINDOW&&at!==undefined)
        M.arrival(c,F.seg(s.elapsed,at,at+.24),{x,y,r:29},{color:C.amber});
      H.part(c,o,id+'-'+side+'-count','readout',hot=>{
        const key=moving&&side==='right'&&s.elapsed===WINDOW;
        const live=clock>=start&&clock<start+WINDOW&&at!==undefined&&s.elapsed-at<.24;
        K.box(c,{x:x-30,y:top+24,w:60,h:62,radius:9,fill:C.navy});
        H.text(c,String(s.counts[side]),x,top+78,{size:60,weight:600,align:'center',
          color:hot||(key?C.coral:live?C.amber:C.text)});
        if(hot)K.path(c,{points:[[x-22,top+84],[x+22,top+84]],stroke:C.coral,width:5});
      });
    });
    H.part(c,o,id+'-name','label',hot=>{
      const text=moving?'moving, speed exaggerated':'parked';
      c.save();c.font=F.font(36,500);const w=c.measureText(text).width;c.restore();
      K.box(c,{x:640-w/2-12,y:top+16,w:w+24+(moving?70:0),h:43,radius:6,fill:C.navy});
      H.text(c,text,640,top+49,{align:'center',color:hot||C.text});
      if(moving)K.path(c,{points:[[640+w/2+18,top+36],[640+w/2+66,top+36]],
        arrow:true,head:12,stroke:hot||C.text,width:3});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    H.title(ctx,o,'The Doppler effect');
    H.stage(ctx,o,o.clock<6.7?'1. Parked: 4 waves reach each side':o.clock<12.5?
      '2. Moving: more ahead, fewer behind':'Ahead: higher pitch. Behind: lower.');
    M.comparison(ctx,o.clock,{start:.6,end:12.5,steps:1000,ease:'linear',
      setting:{label:'Siren motion',values:[false,true]},
      sample:(step,moving)=>sample(WINDOW*step/1000,moving).sourceX,
      drawCopy:(c,s)=>lane(c,o,s.settingValue,s.t),
      drawGap(c,s){
        for(const side of ['left','right'])H.part(c,o,'moving-'+side+'-pitch','label',hot=>{
          const x=side==='left'?240:1040,done=s.t>=12.5;
          const word=done?(side==='left'?'lower pitch':'higher pitch'):'pitch ?';
          c.save();c.font=F.font(36,500);const w=c.measureText(word).width;c.restore();
          K.box(c,{x:x-w/2-10,y:610,w:w+20,h:38,radius:6,fill:C.navy});
          H.text(c,word,x,641,
            {align:'center',color:hot||C.text});
        });
      }});
    H.note(ctx,o,'Each arc is one squeeze of air, spreading out.');
  });}
  K.register('physicsDoppler',{draw,sample});
})();
