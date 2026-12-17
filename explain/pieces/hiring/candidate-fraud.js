/* A borrowed identity travels through hiring; a live-face mismatch breaks
   the remote laptop link. Schematic example people, shared Flow components.
   Basis: hiring ledger F148-F160. Design frame 1280 by 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const LIVE=[[1112,624],[1248,624],[1248,302],[1156,302]];
  const stages=[[0,'A borrowed identity applies'],
    [1.4,'1. The application passes'],[2.8,'2. On video, the face matches the ID'],
    [4.2,'3. An offer goes out'],[5.6,"4. The laptop ships to a helper's home"],
    [7,'5. The real worker logs in from elsewhere'],
    [8.4,'6. A live ID check sees the real worker'],
    [11.4,'7. No match: the hire stops, the link is cut'],
    [12.6,'Matching the ID to a live face stops it']];
  // One reusable drawing per identity, in identical neutral ink.
  // A is round with a flat cap; B has a long outline and a side part.
  function face(c,x,y,b,color,r=43){
    if(b){
      K.path(c,{points:[[x-r*.92,y+r*.95],[x-r,y-r*.52],[x-r*.52,y-r*1.08],
        [x+r*.42,y-r*1.08],[x+r,y-r*.48],[x+r*.92,y+r*.95],
        [x+r*.48,y+r*.95],[x+r*.48,y+r*.48],[x-r*.48,y+r*.48],
        [x-r*.48,y+r*.95]],closed:true,fill:C.navy,stroke:color,width:4,isolate:true});
      K.marker(c,{x,y:y+r*.08,rx:r*.63,ry:r*.91,fill:C.navy,stroke:color,width:3,isolate:true});
      K.path(c,{points:[[x-r*.75,y-r*.1],[x+r*.22,y-r*.86],[x+r*.68,y-r*.22]],stroke:color,width:8,isolate:true});
      for(const dx of [-.32,.32])K.box(c,{x:x+r*dx-r*.25,y:y-r*.1,w:r*.5,h:r*.36,radius:3,fill:C.navy,stroke:color,width:3,isolate:true});
      K.path(c,{points:[[x-r*.1,y+r*.05],[x+r*.1,y+r*.05]],stroke:color,width:3,isolate:true});
    }else{
      K.marker(c,{x,y,rx:r,ry:r*.91,fill:C.navy,stroke:color,width:3,isolate:true});
      K.path(c,{points:[[x-r*.92,y-r*.3],[x-r*.72,y-r*.88],[x+r*.72,y-r*.88],
        [x+r*.92,y-r*.3]],fill:color,closed:true,stroke:color,width:3,isolate:true});
      for(const dx of [-.35,.35])K.marker(c,{x:x+r*dx,y:y+r*.02,rx:r*.07,fill:color,isolate:true});
    }
    K.path(c,{points:[[x-r*.24,y+r*.5],[x+r*.24,y+r*.5]],stroke:color,width:3,isolate:true});
  }
  function laptop(c,x,y,color,w=62){
    K.box(c,{x,y,w,h:w*.58,radius:4,fill:C.navy,stroke:color,width:3,isolate:true});
    K.path(c,{points:[[x-6,y+w*.65],[x+w+6,y+w*.65]],stroke:color,width:4,isolate:true});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,shipped=t>=6.8,linked=t>=8.2,cut=t>=12.6;
    ctx.save();ctx.font=F.font(36,500);
    const appW=Math.max(230,ctx.measureText('Application').width),
      videoX=190+appW+24,videoW=764-videoX,ax=190+appW/2,vx=videoX+videoW/2,
      wide=ctx.measureText('Video interview').width>videoW;
    ctx.restore();
    const part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    H.title(ctx,o,'How a fake candidate gets hired');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    part('hiring-track','route',hot=>{
      for(const [a,b] of [[144,190],[190+appW,videoX],[764,788],[932,956]])
        K.path(ctx,{points:[[a,342],[b,342]],arrow:true,head:8,stroke:hot||C.blue,width:2,isolate:true});
    });
    for(const [id,x,w,name] of [['application',190,appW,'Application'],
      ['video',videoX,videoW,'Video interview'],['offer',788,144,'Offer'],['identity-check',956,258,'ID check']]){
      part(id,'station',hot=>K.box(ctx,{x,y:176,w,h:id==='identity-check'?252:332,radius:16,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true}));
      label(id+'-name',name,x+w/2,164,{align:'center',leading:48,wrap:true,maxWidth:w});
    }
    label('applicant-name','Applicant',170,234,{align:'right'});
    part('applicant','person',hot=>{
      face(ctx,56,300,true,hot||C.blueLt,32);
      K.path(ctx,{points:[[56,343],[56,399],[32,439]],stroke:hot||C.blueLt,width:9,isolate:true});
      K.path(ctx,{points:[[56,399],[78,439]],stroke:hot||C.blueLt,width:9,isolate:true});
      K.path(ctx,{points:[[56,362],[82,382],[102,366]],stroke:hot||C.blueLt,width:7,isolate:true});
    });
    part('borrowed-id','identity',hot=>{
      K.box(ctx,{x:88,y:314,w:56,h:94,radius:6,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      face(ctx,116,348,false,hot||C.blueLt,24);
      K.path(ctx,{points:[[100,390],[132,390]],stroke:hot||C.blueLt,width:3,isolate:true});
    });
    label('borrowed-id-name','borrowed ID',24,540,{color:C.textDim});
    part('application-id','identity',hot=>{
      K.box(ctx,{x:ax-48,y:270,w:96,h:120,radius:8,fill:C.navy,stroke:hot||C.blueLt,width:2,isolate:true});
      face(ctx,ax,310,false,hot||C.blueLt,36);
      K.path(ctx,{points:[[ax-30,368],[ax+30,368]],stroke:hot||C.blueLt,width:3,isolate:true});
    });
    part('call-window','screen',hot=>{
      K.box(ctx,{x:vx-106,y:260,w:212,h:88,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:2,isolate:true});
      face(ctx,vx,300,false,hot||(t>=4?C.blueLt:C.blue),43);
    });
    label('video-method',wide?'stand-in\nor swap':'stand-in or\nface swap',vx,400,{align:'center',leading:37,color:C.textDim});
    part('offer-letter','letter',hot=>{
      K.box(ctx,{x:814,y:284,w:92,h:68,radius:6,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      K.path(ctx,{points:[[814,288],[860,322],[906,288]],stroke:hot||C.blueLt,width:3,isolate:true});
    });
    for(const [id,x,w,at,result] of [['application',204,appW-28,2.6,'passed'],['video',videoX+14,videoW-28,4,'passed'],['offer',798,124,5.4,'hired'],['identity-check',970,230,11.2,'no match']]){
      const done=t>=at,tone=id==='identity-check'?C.coral:C.text;
      const resultY=id==='identity-check'?380:460;
      part(id+'-result','result',hot=>K.box(ctx,{x,y:resultY,w,h:44,radius:10,fill:C.navy,stroke:hot||(done?tone:C.blue),width:2,isolate:true}));
      label(id+'-result-name',done?result:'\u2014',wide&&id==='offer'?856:x+w/2,wide&&id==='offer'?588:resultY+32,{align:'center',color:done?tone:C.textDim});
    }
    for(const [id,x,b,name] of [['id-photo',1018,false,'ID\nphoto'],['live-face',1156,true,'live\nface']]){
      part(id,'face',hot=>{
        K.box(ctx,{x:x-50,y:248,w:100,h:110,radius:8,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
        face(ctx,x,302,b,hot||(b&&t<9.6?C.blue:C.blueLt),43);
      });
      label(id+'-name',name,x+(wide&&id==='id-photo'?12:0),206,{align:'center',leading:32});
    }
    part('compare-rail','route',hot=>K.path(ctx,{points:[[1018,362],[1156,362]],stroke:hot||C.blue,width:2,isolate:true}));
    part('shipping-route','route',hot=>K.path(ctx,{points:[[810,508],[810,532],[606,532],[606,590]],stroke:hot||C.blue,width:2,isolate:true}));
    label('home-name',"Helper's home",330,604,{align:'right'});
    part('home','home',hot=>{
      K.path(ctx,{points:[[354,576],[510,552],[666,576]],stroke:hot||C.blueLt,width:3,isolate:true});
      K.box(ctx,{x:370,y:576,w:280,h:54,radius:5,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
    });
    for(const [id,x] of [['laptop-one',390],['laptop-two',474],['delivered-laptop',558]])part(id,'device',hot=>{
      laptop(ctx,x,580,hot||(id==='delivered-laptop'&&!shipped?C.blue:C.blueLt));
    });
    label('farm-name','laptop farm',330,644,{align:'right',color:C.textDim});
    label('worker-name','Real\nworker,\nelsewhere',1188,482,{align:'right',leading:38});
    part('worker-screen','screen',hot=>{
      K.box(ctx,{x:1010,y:584,w:198,h:80,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3,isolate:true});
      face(ctx,1112,624,true,hot||C.blueLt,32);
    });
    part('live-route','route',hot=>K.path(ctx,{points:[[1208,624],...LIVE.slice(1,-1),[1206,302]],stroke:hot||C.blue,width:2,isolate:true}));
    part('remote-link','link',hot=>K.path(ctx,{points:[[1010,620],[670,620]],stroke:hot||(cut?C.textDim:linked&&t<11.2?C.amber:C.blue),width:linked&&!cut?4:2,dash:cut?[16,10]:[],isolate:true}));
    part('stop-mark','result',hot=>{
      K.marker(ctx,{x:670,y:620,rx:16,fill:C.navy,stroke:hot||(cut?C.coral:C.blue),width:3,isolate:true});
      K.path(ctx,{points:cut?[[662,612],[678,628],[670,620],[678,612],[662,628]]:[[662,620],[678,620]],stroke:hot||(cut?C.coral:C.blue),width:3,isolate:true});
    });
    M.mover(ctx,t,{start:1.4,end:2.6,path:[[144,342],[ax,342]],label:'ID',trail:.18});
    M.arrival(ctx,F.seg(t,2.6,2.8),{x:204,y:460,w:appW-28,h:44});
    M.mover(ctx,t,{start:2.8,end:4,path:[[ax,342],[vx,342]],label:'ID',trail:.18});
    M.arrival(ctx,F.seg(t,4,4.2),{x:vx-106,y:260,w:212,h:88});
    M.mover(ctx,t,{start:4.2,end:5.4,path:[[vx,342],[860,342]],label:'ID',trail:.18});
    M.arrival(ctx,F.seg(t,5.4,5.6),{x:798,y:460,w:124,h:44});
    let laptopHead=null;
    M.mover(ctx,t,{start:5.6,end:6.8,trail:.18,sample:sampleTime=>{
      const point=M.moverPoint([[810,532],[606,532],[606,590]],F.seg(sampleTime,5.6,6.8),{ease:F.smooth});
      laptopHead=point;
      return {point,width:56,height:42};
    }});
    if(laptopHead)E.parts.unowned(ctx,()=>laptop(ctx,laptopHead[0]-20,laptopHead[1]-13,C.blueLt,40));
    M.arrival(ctx,F.seg(t,6.8,7),{x:550,y:576,w:82,h:56});
    M.mover(ctx,t,{start:7,end:8.2,path:[[994,620],[692,620]],trail:.18});
    M.arrival(ctx,F.seg(t,8.2,8.4),{x:370,y:576,w:280,h:54});
    // Shared mover sampling supplies every position, including its soft trail.
    // A static face is painted over its head sample as transient unowned ink.
    let liveHead=null;
    M.mover(ctx,t,{start:8.4,end:9.6,trail:.18,sample:sampleTime=>{
      const point=M.moverPoint(LIVE,F.seg(sampleTime,8.4,9.6),{ease:F.smooth});
      liveHead=point;
      return {point,width:64,height:80};
    }});
    if(liveHead)E.parts.unowned(ctx,()=>face(ctx,liveHead[0],liveHead[1],true,C.blueLt,28));
    M.arrival(ctx,F.seg(t,9.6,9.8),{x:1106,y:248,w:100,h:110});
    M.mover(ctx,t,{start:9.8,end:11.2,path:[[1018,362],[1156,362]],trail:.18});
    M.arrival(ctx,F.seg(t,11.2,11.4),{x:970,y:380,w:230,h:44},{color:C.coral});
    M.mover(ctx,t,{start:11.4,end:12.6,path:[[980,620],[670,620]],color:C.coral,outline:C.coral,trail:.18});
    H.note(ctx,o,'Schematic; example people. Checks can run at every step.');
  });}
  K.register('hiringCandidateFraud',{draw},{prefix:'hiring'});
})();
