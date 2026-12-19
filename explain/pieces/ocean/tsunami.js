/* Vertical seafloor lift moves the full water column. A surface disturbance
   splits, then slows and grows over the shelf. Ocean ledger T001-T014.
   Shared Flow painters and path sampling; design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const SEA=300,FLOOR=640,SHORE=1000,WATER=H.mix(C.navy,C.blue,.55);
  const coast=[[64,FLOOR],[600,FLOOR],[960,430],[SHORE,SEA],[1120,280],[1240,266]];
  const beach=x=>x<=1120?F.lerp(300,280,(x-SHORE)/120):F.lerp(280,266,(x-1120)/120);
  const round=u=>{const a=F.clamp(Math.abs(u));return (1-a**4)**2;};
  const stages=[[0,'A calm ocean above a fault'],
    [.6,'1. An undersea quake jolts the seafloor up'],
    [2,'2. The whole water column lifts with it'],
    [3.6,'3. Gravity pulls it down: it splits in two'],
    [5.2,'4. Over deep water: fast, long and low'],
    [8.2,'5. Near shore it slows and grows taller'],
    [11.4,'6. It floods ashore as a fast surge'],
    [13,'The seafloor moved the ocean above it']];
  // Water fills each raised surface down to the same sea, with no baseline
  // through the hump. Shared Flow paints the water through the surface mask.
  function crest(ctx,t,x,w,h,points,bottom){
    const height=Math.max(.01,h);
    E.parts.unowned(ctx,()=>{
      ctx.save();ctx.beginPath();ctx.rect(64,180,1176,460);ctx.clip();
      ctx.beginPath();F.line(ctx,[...points,...bottom]);ctx.closePath();ctx.clip();
      M.mover(ctx,t,{point:[x,SEA],sample:undefined,echoes:0,
        minWidth:w+2*height,label:'',height:2*height+44,
        color:WATER,outline:WATER});
      ctx.restore();
    });
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,lift=F.seg(t,.6,2),column=F.seg(t,2,3.6),split=F.seg(t,3.6,5.2),
      deep=F.seg(t,5.2,8.2),shelf=F.seg(t,8.2,11.4),surge=F.seg(t,11.4,13);
    const raised=30*lift,waterLift=30*column;
    const waveX=t<3.6?192:t<5.2?M.moverPoint([[192,SEA],[322,SEA]],split)[0]:
      t<8.2?M.moverPoint([[322,SEA],[802,SEA]],deep)[0]:
      M.moverPoint([[802,SEA],[942,SEA]],shelf)[0];
    const waveW=t<3.6?200:t<5.2?F.lerp(200,250,split):F.lerp(250,116,shelf);
    const waveH=t<3.6?waterLift:t<5.2?F.lerp(30,18,split):F.lerp(18,108,shelf);
    const secondX=waveX-F.lerp(245,132,shelf)*split,secondH=14*split*F.lerp(1,4.8,shelf);
    const profile=(x,w,h)=>Array.from({length:65},(_,i)=>
      [x-w/2+w*i/64,SEA-Math.max(.01,h)*round(2*i/64-1)]);
    const front=M.moverPoint([[SHORE,SEA],[1220,SEA]],surge)[0];
    const peak=F.lerp(942,1015,surge),left=884;
    const lead=t<11.4?profile(waveX,waveW,waveH):[
      ...Array.from({length:33},(_,i)=>[F.lerp(left,peak,i/32),SEA-108*round(1-i/32)]),
      ...Array.from({length:64},(_,i)=>{const u=(i+1)/64;
        const sheet=u<=.875?F.lerp(beach(front)-42,192,round(u/.875)):
          beach(front)-42*Math.sqrt(Math.max(0,1-((u-.875)/.125)**2));
        return [F.lerp(peak,front,u),F.lerp(F.lerp(beach(front),192,round(u)),sheet,surge)];})];
    const following=profile(secondX,F.lerp(210,140,shelf),secondH);
    const outX=M.moverPoint([[192,SEA],[-120,SEA]],split)[0];
    const outgoing=profile(outX,F.lerp(210,72,split),t<3.6?0:18*split);
    const surface=x=>Math.min(SEA,...[lead,following,outgoing].map(points=>{
      for(let i=1;i<points.length;i++)if(x>=points[i-1][0]&&x<=points[i][0])
        return F.lerp(points[i-1][1],points[i][1],(x-points[i-1][0])/(points[i][0]-points[i-1][0]));
      return SEA;
    }));
    const top=Array.from({length:590},(_,i)=>{const x=F.lerp(64,front,i/589);return [x,surface(x)];});
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,w)=>ctx.measureText(full).width<=w?full:short;
    const columnName=fit('the whole water column','whole water column',540);
    const note=fit('Schematic: heights exaggerated, distances squashed.',
      'Heights exaggerated; distances squashed.',1152);
    const stage=fit(stages.filter(([at])=>t>=at).at(-1)[1],
      t<2?'1. A quake lifts the seafloor':t<3.6?'2. The whole water column lifts':
      t<5.2?'3. Gravity splits the hump in two':t<8.2?'4. Deep water: fast, long and low':
      t<11.4?'5. Shallow water: slower and taller':t<13?'6. Water surges ashore':
      'The seafloor moved the ocean above it',1152);
    ctx.restore();
    H.title(ctx,o,'How a tsunami forms');
    H.stage(ctx,o,stage);
    H.part(ctx,o,'speed-name','label',hot=>H.text(ctx,'wave speed',310,162,{color:hot||C.textDim}));
    H.part(ctx,o,'speed','readout',hot=>H.text(ctx,t<5.2?'—':t<8.2?'over 500 mph':'20-30 mph',310,218,
      {size:56,weight:600,color:hot||(t<5.2?C.textDim:C.amber)}));
    H.part(ctx,o,'speed-metric','label',hot=>H.text(ctx,t<5.2?'—':t<8.2?'over 800 km/h':'30-50 km/h',310,260,
      {color:hot||(t<5.2?C.textDim:C.amber)}));
    H.part(ctx,o,'ocean','water',hot=>K.path(ctx,{points:[[64,SEA],[SHORE,SEA],...coast.slice(0,4).reverse()],
      closed:true,fill:hot||WATER,stroke:null}));
    H.part(ctx,o,'seafloor','terrain',hot=>K.path(ctx,{points:[...coast,[1240,658],[64,658]],
      closed:true,fill:hot||C.tealDk,stroke:hot||C.teal,width:3}));
    H.part(ctx,o,'surge','water',hot=>{
      const wet=top.filter(([x])=>x>=SHORE);
      K.path(ctx,{points:[[SHORE-.1,surface(SHORE)],...wet,[front,beach(front)+.1],
        ...coast.filter(([x])=>x>SHORE&&x<front).reverse(),[SHORE-.1,SEA+.1]],
        closed:true,fill:hot||WATER,stroke:null});
    });
    const coastBottom=t<11.4?[[lead.at(-1)[0],SEA],[lead[0][0],SEA]]:
      [[front,beach(front)],...coast.filter(([x])=>x>=SHORE&&x<front).reverse(),[left,SEA]];
    crest(ctx,t,t<11.4?waveX:(left+front)/2,t<11.4?waveW:front-left,waveH,lead,coastBottom);
    crest(ctx,t,secondX,F.lerp(210,140,shelf),secondH,following,
      [[following.at(-1)[0],SEA],[following[0][0],SEA]]);
    crest(ctx,t,outX,F.lerp(210,72,split),t<3.6?0:18*split,outgoing,
      [[outgoing.at(-1)[0],SEA],[outgoing[0][0],SEA]]);
    H.part(ctx,o,'wave-route','route',hot=>K.path(ctx,{points:top,
      stroke:hot||C.blueLt,width:3,cap:'round',join:'round'}));
    E.parts.unowned(ctx,()=>{
      let segment=[];
      const paint=()=>{if(segment.length>1)K.path(ctx,{points:segment,stroke:C.amber,width:4,cap:'round',join:'round'});segment=[];};
      top.forEach((point,i)=>{
        if(point[1]<SEA-.001){if(!segment.length&&i)segment.push(top[i-1]);segment.push(point);}
        else if(segment.length){segment.push(point);paint();}
      });
      paint();
    });
    E.parts.unowned(ctx,()=>{
      ctx.save();ctx.beginPath();F.line(ctx,[...lead,...coastBottom]);ctx.closePath();ctx.clip();
      M.arrival(ctx,surge,{x:front-44,y:beach(front)-42,w:44,h:42},{color:C.amber,alpha:.3});
      ctx.restore();
    });
    H.part(ctx,o,'source-column','water-column',hot=>{
      K.path(ctx,{points:[[92,SEA-waterLift],[292,SEA-waterLift],[292,FLOOR-waterLift],[92,FLOOR-waterLift]],
        closed:true,fill:null,stroke:hot||C.blueLt,width:2,dash:[8,7]});
      [400,485,570].forEach(y=>K.path(ctx,{points:[[108,y-waterLift],[276,y-waterLift]],
        stroke:hot||(t>=2&&t<3.6?C.amber:C.blue),width:4}));
    });
    H.part(ctx,o,'block','seafloor-block',hot=>{
      K.path(ctx,{points:[[92,FLOOR-raised],[292,FLOOR-raised],[292,658],[92,658]],closed:true,
        fill:hot||C.teal,stroke:hot||(t>=.6&&t<2?C.amber:C.tealLt),width:3});
      K.path(ctx,{points:[[192,650-raised],[192,624-raised]],stroke:hot||C.amber,width:5,arrow:true,head:12});
    });
    H.part(ctx,o,'fault','fault',hot=>K.path(ctx,{points:[[292,658],[292,FLOOR-raised],[313,624-raised]],stroke:hot||C.ink,width:5}));
    H.part(ctx,o,'fault-name','label',hot=>H.text(ctx,'fault',340,644,{color:hot||C.text}));
    H.part(ctx,o,'column-name','label',hot=>H.text(ctx,columnName,328,460,{color:hot||C.text}));
    H.part(ctx,o,'column-leader','attachment',hot=>K.path(ctx,{points:[[328,446],[292,446]],stroke:hot||C.textDim,width:2}));
    H.part(ctx,o,'deep-name','label',hot=>H.text(ctx,'deep ocean',500,570,{color:hot||C.textDim,align:'center'}));
    H.part(ctx,o,'shelf-name','label',hot=>H.text(ctx,'shallow shelf',920,360,{color:hot||C.textDim,align:'right'}));
    H.note(ctx,o,note);
  });}
  K.register('oceanTsunami',{draw});
})();
