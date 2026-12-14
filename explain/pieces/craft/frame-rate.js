/* EXPLAIN.craftFrameRate.draw(ctx,V,{p,t,alpha,labels,highlight})
   Why films run at 24 frames per second, as a zoom: a 35 mm strip carrying
   picture frames and a soundtrack beside them, a screen and a dated history.
   The camera goes into two frames of the strip (EXPLAIN.motion.zoom, direct
   page mode). Inside, the strip runs at one fixed speed past the picture gate
   and the sound reader: the gate shows one still at a time on the screen while
   the reader turns the soundtrack into a steady tone. Sound on the same strip
   is why the speed had to be fixed; 24 fps (90 feet a minute) became it.
   Shown slowed down; schematic ball and soundtrack. Source: craft ledger
   C035-C043, C067-C069. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  // Ball position inside a frame, as fractions of the frame, for frames 0..5.
  const ball=i=>{i=F.mod(i,6);return [.14+.144*i,.78-1.9*(.144*i+.06)*(1-.144*i-.06)*1.55];};
  // Outer strip: six frames in a row, the soundtrack band below them.
  const SX=64,SY=160,SW=1152,SH=176,PITCH=188,FW=168,FY=SY+30,FH=92,TY=SY+132;
  const FOCUS={x:SX+20+2*PITCH-10,y:SY,w:2*PITCH+2,h:SH};
  const track=(c,x0,x1,y,h,phase,color,width)=>{const pts=[];
    for(let x=x0;x<=x1;x+=4)pts.push([x,y+h/2*Math.sin((x+phase)/9)*(.55+.45*Math.sin((x+phase)/53))]);
    K.path(c,{points:pts,stroke:color,width,isolate:true});};
  function stripPart(c,o,x0,x1,hot){
    // Strip base, whole sprocket holes, whole frames and the soundtrack between x0 and x1.
    K.box(c,{x:x0,y:SY,w:x1-x0,h:SH,radius:6,fill:'#141a3e',stroke:null,isolate:true});
    for(let x=x0+10;x+14<=x1-6;x+=31)for(const y of [SY+8,SY+SH-22])K.box(c,{x,y,w:14,h:14,radius:3,fill:C.ink,stroke:null,isolate:true});
    for(let i=0;i<6;i++){const x=SX+20+i*PITCH;if(x<x0||x+FW>x1)continue;const [bx,by]=ball(i);
      K.box(c,{x,y:FY,w:FW,h:FH,radius:4,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      K.marker(c,{x:x+12+bx*(FW-24),y:FY+10+by*(FH-20),rx:9,fill:hot||C.tealLt,isolate:true});}
    track(c,x0+8,x1-8,TY,22,0,hot||C.blueLt,3);
  }
  function outer(c,o){
    H.part(c,o,'film-strip','strip',hot=>{stripPart(c,o,SX,SX+SW,hot);
      K.box(c,{x:FOCUS.x,y:FOCUS.y,w:FOCUS.w,h:FOCUS.h,radius:14,fill:null,stroke:hot||C.amber,width:3,isolate:true});});
    if(o.labels)H.part(c,o,'strip-labels','label',hot=>{H.text(c,'Picture frames',SX,SY+SH+40,{color:hot||C.textDim});H.text(c,'Soundtrack: the wavy band',SX+SW,SY+SH+40,{color:hot||C.textDim,align:'right'});});
    H.part(c,o,'screen','screen',hot=>{
      K.box(c,{x:64,y:400,w:440,h:236,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      const pts=Array.from({length:26},(_,k)=>{const [bx,by]=ball(k/5);return [90+bx*360,418+by*170];});
      c.save();c.setLineDash([10,12]);K.path(c,{points:pts,stroke:hot||C.tealDk,width:4,isolate:true});c.restore();
      const [bx,by]=ball(5);K.marker(c,{x:90+bx*360,y:418+by*170,rx:18,fill:hot||C.tealLt,isolate:true});
      H.text(c,'Seen as smooth motion',84,618,{color:hot||C.textDim});
    });
    H.part(c,o,'timeline','timeline',hot=>{
      H.text(c,'Silent era: no fixed speed',548,436,{color:hot||C.text});
      H.text(c,'(sources: 12 to 40 fps)',548,482,{color:hot||C.textDim});
      H.text(c,'Sound on film needs one speed',548,532,{color:hot||C.text});
      H.text(c,'24 fps, set 1926 to 1930',548,578,{color:hot||C.amber});
      H.text(c,'35 mm: 90 feet a minute',548,624,{color:hot||C.text});
    });
  }
  function focus(c,o){H.part(c,o,'strip-zoom','strip',hot=>stripPart(c,o,FOCUS.x,FOCUS.x+FOCUS.w,hot));}
  // Inside: the strip runs left at one fixed speed (the single mover).
  const IP=220,IW=196,IY=196,IH=118,ITY=IY+IH+26,GATE=524,READER=960,HY=IY-30,HH=IH+108;
  function inside(c,o,s){
    const shift=s.p*6*IP,shown=Math.round((shift+GATE-84)/IP);
    H.part(c,o,'projector','strip',hot=>{
      K.box(c,{x:64,y:HY,w:1152,h:HH,radius:8,fill:'#141a3e',stroke:hot||C.tealDk,width:2,isolate:true});
      // The strip runs inside a fixed housing; both ends are covered by the
      // feed and take-up housings, so frames slide out from under one cover
      // and back under the other (a fixed window, never a moving mask).
      c.save();c.beginPath();c.rect(64,HY,1152,HH);c.clip();
      for(let i=-2;i<14;i++){
        const x=84+i*IP-shift;if(x+IW<64||x>1216)continue;
        const [bx,by]=ball(i);
        K.box(c,{x,y:IY,w:IW,h:IH,radius:5,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
        K.marker(c,{x:x+16+bx*(IW-32),y:IY+12+by*(IH-24),rx:12,fill:hot||C.tealLt,isolate:true});
        for(const dx of [14,74,134])for(const y of [IY-22,IY+IH+60])K.box(c,{x:x+dx,y,w:16,h:14,radius:3,fill:C.ink,stroke:null,isolate:true});
      }
      track(c,64,1216,ITY,26,shift,hot||C.blueLt,4);
      c.restore();
      for(const x of [64,1102]){K.box(c,{x,y:HY,w:114,h:HH,radius:8,fill:'#1d2450',stroke:hot||C.blue,width:3,isolate:true});
        K.marker(c,{x:x+57,y:HY+HH/2,rx:40,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true});
        K.marker(c,{x:x+57,y:HY+HH/2,rx:10,fill:C.ink,isolate:true});}
    });
    H.part(c,o,'gate','gate',hot=>{
      K.box(c,{x:GATE-8,y:IY-10,w:IW+16,h:IH+20,radius:8,fill:null,stroke:hot||C.amber,width:5,isolate:true});
      H.text(c,'Picture gate',GATE+IW/2,IY+IH+122,{align:'center',color:hot||C.text});
    });
    H.part(c,o,'reader','reader',hot=>{
      K.marker(c,{x:READER,y:ITY-19,rx:7,fill:hot||C.amber,isolate:true});
      K.path(c,{points:[[READER,ITY-12],[READER,ITY+18]],stroke:hot||C.amber,width:5,isolate:true});
      H.text(c,'Sound reader',READER,IY+IH+122,{align:'center',color:hot||C.text});
    });
    H.part(c,o,'projected','screen',hot=>{
      K.box(c,{x:64,y:474,w:300,h:150,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      const [bx,by]=ball(shown);K.marker(c,{x:64+(.08+.84*bx)*300,y:474+(.14+.72*by)*150,rx:14,fill:hot||C.tealLt,isolate:true});
    });
    H.part(c,o,'sound-out','wave',hot=>{
      K.box(c,{x:916,y:474,w:300,h:150,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      const pts=[];for(let x=930;x<=1202;x+=3)pts.push([x,549-30*Math.sin((x-930)/14)]);
      K.path(c,{points:pts,stroke:hot||C.amber,width:4,isolate:true});
    });
    H.part(c,o,'speed','label',hot=>{
      H.text(c,'One fixed speed',640,520,{align:'center',color:hot||C.amber});
      H.text(c,'Steady speed: steady pitch',640,566,{align:'center',color:hot||C.text});
      H.text(c,'Shown slowed down',640,612,{align:'center',color:hot||C.textDim});
    });
  }
  const labels={read:'A film strip carries pictures and sound',in:'Into the strip',settle:'Pictures and soundtrack on one strip',
    run:'One speed past the gate and the sound reader',out:'Back out',hold:'Sound fixed the speed: 24 frames a second'};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    M.zoom(ctx,o.clock,{direct:true,from:{draw:c=>outer(c,o),focus:c=>focus(c,o)},focus:FOCUS,
      frame:{x:48,y:146,w:1184,h:486},inside:(c,s)=>inside(c,o,s),
      overlay:(c,s)=>{H.title(c,o,'Why films run at 24 frames a second');H.stage(c,o,labels[s.phase]);}});
  });}
  K.register('craftFrameRate',{draw});
})();
