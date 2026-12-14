/* EXPLAIN.craftFrameRate.draw(ctx,V,{p,t,alpha,labels,highlight})
   Why films run at 24 frames per second, as a zoom: a film strip beside a
   screen and a rate timeline. The camera goes into the strip (EXPLAIN.motion.zoom,
   direct page mode): six still frames sit side by side and a gate lights one at
   a time while a small screen shows only that frame, so the ball moves in still
   steps. The camera returns to the whole picture. Silent-era rates are stated as
   the sources' ranges. Schematic ball; source: craft ledger C035-C043. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  // Ball position inside a frame, as fractions of the frame, for frames 0..5.
  const ball=i=>[.14+.144*i,.78-1.9*(.144*i+.06)*(1-.144*i-.06)*1.55];
  const SX=96,SW=224,FH=76,SY=166; // outer strip: six frames stacked
  function strip(c,o){
    H.part(c,o,'film-strip','strip',hot=>{
      K.box(c,{x:SX,y:SY-14,w:SW,h:6*FH+28,radius:6,fill:'#141a3e',stroke:null,isolate:true});
      for(let j=0;j<14;j++)for(const x of [SX+8,SX+SW-22])K.box(c,{x,y:SY-6+j*34,w:14,h:18,radius:4,fill:C.ink,stroke:null,isolate:true});
      for(let i=0;i<6;i++){
        const y=SY+i*FH+6,x=SX+34,w=SW-68,h=FH-12,[bx,by]=ball(i);
        K.box(c,{x,y,w,h,radius:4,fill:C.navy,stroke:hot||(i>=1&&i<=4?C.amber:C.blue),width:i>=1&&i<=4?3:2,isolate:true});
        K.marker(c,{x:x+bx*w,y:y+by*h,rx:9,fill:hot||C.tealLt,isolate:true});
      }
    });
  }
  function outer(c,o){
    strip(c,o);
    H.part(c,o,'screen','screen',hot=>{
      K.box(c,{x:420,y:166,w:790,h:300,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      const pts=Array.from({length:26},(_,k)=>{const [bx,by]=ball(k/5);return [440+bx*600+60,186+by*240];});
      c.save();c.setLineDash([10,12]);K.path(c,{points:pts,stroke:hot||C.tealDk,width:4,isolate:true});c.restore();
      const [bx,by]=ball(5);K.marker(c,{x:500+bx*600,y:186+by*240,rx:22,fill:hot||C.tealLt,isolate:true});
      H.text(c,'Seen as one smooth motion',440,448,{color:hot||C.textDim});
    });
    H.part(c,o,'timeline','timeline',hot=>{
      H.text(c,'Silent era: no fixed rate (12 to 40 fps)',420,530,{color:hot||C.text});
      H.text(c,'1926 to 1930: sound film fixes 24 fps',420,580,{color:hot||C.text});
      H.text(c,'Each frame: 1/24 s, about 42 ms',420,630,{color:hot||C.amber});
    });
  }
  function inside(c,o,s){
    const n=s.phase==='run'?Math.min(11,Math.floor(s.p*12)):-1,lit=n<0?-1:n%6;
    const fx=i=>110+i*180,FY=206,FW=164,FHH=124;
    H.part(c,o,'frames','strip',hot=>{
      K.box(c,{x:80,y:FY-40,w:1120,h:FHH+80,radius:8,fill:'#141a3e',stroke:hot||C.tealDk,width:2,isolate:true});
      for(let j=0;j<32;j++)for(const y of [FY-30,FY+FHH+14])K.box(c,{x:96+j*35,y,w:18,h:14,radius:4,fill:C.ink,stroke:null,isolate:true});
    });
    for(let i=0;i<6;i++)H.part(c,o,'frame-'+(i+1),'frame',hot=>{
      const [bx,by]=ball(i),on=i===lit;
      K.box(c,{x:fx(i),y:FY,w:FW,h:FHH,radius:6,fill:C.navy,stroke:hot||(on?C.amber:C.blue),width:on?6:2,isolate:true});
      K.marker(c,{x:fx(i)+bx*FW,y:FY+by*FHH,rx:12,fill:hot||C.tealLt,isolate:true});
    },i);
    H.part(c,o,'projected','screen',hot=>{
      K.box(c,{x:600,y:390,w:440,h:180,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      const [bx,by]=ball(Math.max(0,lit));K.marker(c,{x:600+(.06+.88*bx)*440,y:390+(.14+.76*by)*180,rx:18,fill:hot||C.tealLt,isolate:true});
    });
    H.part(c,o,'counter','label',hot=>{
      H.text(c,'Screen shows frame '+(lit<0?1:lit+1),120,450,{color:hot||C.text});
      H.text(c,'one still for 1/24 s',120,500,{color:hot||C.textDim});
      H.text(c,'Projectors flash each frame 2 or 3 times',120,622,{color:hot||C.textDim});
    });
  }
  const labels={read:'A film is a strip of still frames',in:'Into the strip',settle:'Six frames, six stills',
    run:'One still at a time, 24 each second',out:'Back out: the stills read as motion',hold:'24 stills a second read as motion'};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    M.zoom(ctx,o.clock,{direct:true,from:{draw:c=>outer(c,o)},focus:{x:SX,y:SY+FH,w:SW,h:4*FH},
      frame:{x:48,y:146,w:1184,h:494},inside:(c,s)=>inside(c,o,s),
      overlay:(c,s)=>{H.title(c,o,'Why films run at 24 frames a second');H.stage(c,o,labels[s.phase]);}});
  });}
  K.register('craftFrameRate',{draw});
})();
