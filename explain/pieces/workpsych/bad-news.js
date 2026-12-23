/* Two example notes take different routes. A separate interview count
   retains its at-least-once qualifier. Work psychology S001-S010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  function person(c,x,y,s,color){
    K.marker(c,{x,y,rx:18*s,fill:color});
    K.path(c,{points:[[x,y+35*s],[x,y+73*s]],stroke:color,width:28*s});
    for(const d of [-1,1]){
      K.path(c,{points:[[x+d*10*s,y+35*s],[x+d*29*s,y+66*s]],stroke:color,width:10*s});
      K.path(c,{points:[[x,y+68*s],[x+d*21*s,y+110*s]],stroke:color,width:12*s});
    }
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    ctx.save();ctx.font=F.font(36,600);
    const noteW=Math.max(230,ctx.measureText('good news').width+32);
    const thoughtW=Math.max(340,ctx.measureText('How will I look?').width+36);
    const wide=ctx.measureText('felt unable to raise an important concern').width>1152;
    const fullNote='Top: an example. Below: 40 employees interviewed, 2003.';
    const footer=ctx.measureText(fullNote).width<=1152?fullNote:'Example above; 40 employees below, 2003.';
    ctx.restore();
    const q=(a,b)=>M.moverPoint([[0,0],[1,0]],F.seg(t,a,b),{ease:'linear'})[0];
    const worry=q(4.8,6.4),back=q(6.4,8.4);
    H.title(ctx,o,'Bad news at work');
    H.stage(ctx,o,t<3?'1. Good news goes straight over':t<4.8?'2. Bad news starts out':
      t<8.6?'3. A worry turns it back':'4. A study asked 40 employees');
    for(const [id,x] of [['employee',150],['boss',1130]]){
      H.part(ctx,o,id,'figure',hot=>person(ctx,x,244,1.5,hot||C.blueLt));
      H.part(ctx,o,id+'-name','label',hot=>H.text(ctx,id,x,474,{align:'center',color:hot||C.text}));
    }
    H.part(ctx,o,'desk','desk',hot=>{
      K.path(ctx,{points:[[285,444],[530,444]],stroke:hot||C.blue,width:7});
      for(const x of [301,514])K.path(ctx,{points:[[x,444],[x,464]],stroke:hot||C.blue,width:5});
    });
    H.part(ctx,o,'path','route',hot=>K.path(ctx,{points:[[380,330],[904,330]],stroke:hot||C.blue,width:3}));
    H.part(ctx,o,'tray','tray',hot=>K.path(ctx,{
      points:[[904-noteW/2-12,312],[904-noteW/2-12,350],[904+noteW/2+12,350],[904+noteW/2+12,312]],
      stroke:hot||C.blueLt,width:5}));
    H.part(ctx,o,'thought','thought',hot=>{
      // It starts beside the employee's head and grows out over the route.
      const w=F.lerp(120,thoughtW,worry),h=F.lerp(48,86,worry),left=226,ink=hot||(t>=4.8&&t<6.4?C.amber:C.blueLt);
      K.box(ctx,{x:left,y:206-h/2,w,h,radius:22,fill:C.navy,stroke:ink,width:hot?6:3});
      K.path(ctx,{points:[[left,198],[190,232],[left+4,216]],stroke:ink,width:hot?6:3});
      // The empty thought acquires words as its existing outline expands.
      if(t>=4.8){
        ctx.save();ctx.beginPath();ctx.rect(left+12,172,w-24,70);ctx.clip();
        H.text(ctx,'How will I look?',left+w/2,219,{align:'center',weight:600,color:hot||C.text});ctx.restore();
      }
    });
    // Shared movers own both notes, including their waiting and settled poses.
    // They are never advertised as selectable transient parts.
    const goodPoint=M.moverPoint([[380,300],[904,300]],F.seg(t,.6,3),{ease:'linear'});
    const badPoint=t<6.4?M.moverPoint([[380,398],[555,330]],F.seg(t,3,4.8),{ease:'linear'}):
      M.moverPoint([[555,330],[380,398]],F.seg(t,6.4,8.4),{ease:'linear'});
    const goodActive=t>=.6&&t<3,badActive=t>=3&&t<4.8||t>=6.4&&t<8.4;
    M.mover(ctx,t,{start:0,echoes:0,color:goodActive?C.amber:C.tealDk,outline:C.blueLt,
      sample:()=>({point:goodPoint,label:null,width:noteW,height:84})});
    M.mover(ctx,t,{start:0,echoes:0,color:badActive?C.amber:C.navy,outline:H.mix(C.blueLt,C.coral,back),
      sample:()=>({point:badPoint,label:null,width:noteW,height:84})});
    E.parts.unowned(ctx,()=>{
      H.text(ctx,'good news',goodPoint[0],goodPoint[1]+12,{align:'center',weight:600,color:goodActive?C.ink:C.text});
      H.text(ctx,'bad news',badPoint[0],badPoint[1]+12,{align:'center',weight:600,color:badActive?C.ink:C.text});
    });
    H.part(ctx,o,'study-divider','divider',hot=>K.path(ctx,{points:[[64,486],[1216,486]],stroke:hot||C.blue,width:2}));
    H.part(ctx,o,'study-question','label',hot=>H.text(ctx,wide?'unable to raise an important concern':
      'felt unable to raise an important concern',64,530,{color:hot||C.text}));
    for(let i=0;i<40;i++){
      const fill=i<34?q(8.6+4.6*i/34,8.6+4.6*(i+1)/34):0;
      H.part(ctx,o,'interview-person-'+(i+1),'figure',hot=>person(ctx,90+34*(i%20),553+58*Math.floor(i/20),.34,
        hot||H.mix(C.blue,C.amber,fill)));
    }
    H.part(ctx,o,'study-count','number',hot=>H.text(ctx,t>=13.2?'34 of 40':'?',996,602,
      {size:64,weight:650,align:'center',color:hot||C.amber}));
    H.part(ctx,o,'study-qualifier','label',hot=>H.text(ctx,'at least once',996,650,{align:'center',color:hot||C.text}));
    H.note(ctx,o,footer);
  });}
  K.register('workpsychBadNews',{draw},{prefix:'workpsych'});
})();
