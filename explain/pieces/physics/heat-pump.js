/* Heating-mode schematic. Shared Flow path sampling, mover and arrivals.
   Physics ledger H001-H016. Two outdoor heat units plus one electricity
   unit deliver three heat units to the room in this labelled example. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const OUT=[[280,480],[400,480],[400,400],[280,400],[280,360],[400,360],[400,320]];
  const IN=[[820,320],[820,360],[940,360],[940,420],[820,420],[820,480],[940,480],[940,520]];
  const LOOP=[...OUT,[545,320],...IN,[280,520],OUT[0]];
  const TO_COMP=[[400,440],[400,400],[280,400],[280,360],[400,360],[400,320],[545,320]];
  const TO_ROOM=[[545,320],[589,320],...IN.slice(0,5)];
  const RETURN=[[820,420],[820,480],[940,480],[940,520],[550,520],[522,520],
    [280,520],[280,480],[400,480],[400,440]];
  const LAP_A=[...TO_COMP,...TO_ROOM.slice(1)];
  // State changes use the same exit vertices and arc lengths as the mover.
  const length=points=>points.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-points[i][0],p[1]-points[i][1]),0);
  const at=(points,vertex,a,b)=>a+(b-a)*length(points.slice(0,vertex+1))/length(points);
  const HOT_AT=at(TO_ROOM,1,5.2,6.2),COLD_AT=at(RETURN,5,9.2,10.6);
  const LAP_HOT=at(LAP_A,TO_COMP.length,10.6,12),LAP_COLD=at(RETURN,5,12,13.4);
  const HEAT=[
    {id:'outside-heat-1',a:.6,b:1.8,path:[[160,440],[400,440]]},
    {id:'outside-heat-2',a:1.8,b:3,path:[[160,480],[280,480]]},
    {id:'room-heat-1',a:6.2,b:7.2,path:[[1028,392],[1190,392]]},
    {id:'room-heat-2',a:7.2,b:8.2,path:[[1028,480],[1190,480]]},
    {id:'room-heat-3',a:8.2,b:9.2,path:[[1028,520],[1190,520]]}];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,travel=(path,a,b)=>M.moverPoint(path,F.seg(t,a,b),{ease:'linear'});
    const point=t<3.2?[400,440]:t<4.2?travel(TO_COMP,3.2,4.2):t<5.2?[545,320]:
      t<6.2?travel(TO_ROOM,5.2,6.2):t<9.2?[820,420]:t<10.6?travel(RETURN,9.2,10.6):
      t<12?travel(LAP_A,10.6,12):travel(RETURN,12,13.4);
    const hot=t>=HOT_AT&&t<COLD_AT||t>=LAP_HOT&&t<LAP_COLD;
    const final=t>=13.4,gas=t<3.2?F.seg(t,.6,3):t<6.2?1:t<9.2?1-F.seg(t,6.2,9.2):
      t<10.6?0:t<12?F.seg(t,10.6,LAP_HOT):1-F.seg(t,12,LAP_COLD);
    const diameter=56;
    const outside=HEAT.slice(0,2).filter(h=>t>=h.b).length,
      electric=t>=5.2?1:0,room=HEAT.slice(2).filter(h=>t>=h.b).length;
    const part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',color=>H.text(ctx,text,x,y,{...extra,color:color||extra.color||C.text}));
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,w)=>ctx.measureText(full).width<=w?full:short;
    const air=fit('outdoor air, below freezing','air below freezing',558);
    const note=fit('Schematic. Typical: about 2 to 4 heat / electricity.',
      'Schematic. Typical: about 2 to 4.',1152);
    const tag=hot?'hotter than the room':'colder than outside air',tw=ctx.measureText(tag).width;
    let fullSum=ctx.measureText('examplefrom outsideelectricityinto the room').width;
    ctx.font=F.font(64,600);fullSum+=ctx.measureText('000').width;
    ctx.font=F.font(44,500);fullSum+=ctx.measureText('+=').width+96;
    ctx.font=F.font(36,500);
    const captions=fullSum<=1152?['from outside','electricity','into the room']:['outside','electricity','room'];
    const terms=[['example-name','example',36],['outside-count',String(outside),64],['outside-share',captions[0],36],
      ['energy-plus','+',44],['electricity-count',String(electric),64],['electricity-name',captions[1],36],
      ['energy-equals','=',44],['heat-count',String(room),64],['heat-name',captions[2],36]];
    const widths=terms.map(([,text,size])=>{ctx.font=F.font(size,500);return ctx.measureText(text).width;});
    const gap=Math.min(18,(1152-widths.reduce((a,b)=>a+b,0))/8);
    ctx.restore();
    const stage=t<.6?'Heating mode: a closed loop':t<3.2?'1. Colder than the outdoor air':
      t<HOT_AT?'2. Compressor squeezes the gas':t<5.6?'2. Squeezed: hotter than the room':
      t<9.2?'3. Gives its heat to the room':t<COLD_AT?'4. Valve drops the pressure':
      t<10.6?'4. Valve drops pressure: cold again':'Heat moved in, not made';
    H.title(ctx,o,'Heat pump');H.stage(ctx,o,stage);
    part('outdoor-air','air',color=>{
      K.box(ctx,{x:64,y:160,w:586,h:440,radius:0,fill:color||H.mix(C.navy,C.blue,.22)});
      [[104,280],[160,330],[208,270]].forEach(([x,y])=>{
        K.path(ctx,{points:[[x-8,y],[x+8,y]],stroke:color||C.blueLt,width:2});
        K.path(ctx,{points:[[x,y-8],[x,y+8]],stroke:color||C.blueLt,width:2});
      });
    });
    part('room-air','air',color=>K.box(ctx,{x:690,y:160,w:526,h:440,radius:0,
      fill:color||H.mix(C.navy,C.amber,.22)}));
    part('wall','wall',color=>{
      K.box(ctx,{x:650,y:160,w:40,h:440,radius:0,fill:C.indigo,stroke:color||C.textDim,width:3});
      for(let y=170;y<583;y+=24)K.path(ctx,{points:[[654,y],[686,y+14]],stroke:color||C.blueLt,width:2});
    });
    label('outside-name',air,80,204,{color:C.textDim});
    label('room-name','warm room',1200,204,{align:'right'});
    label('wall-name','house wall',720,260,{color:C.textDim});
    part('wall-leader','leader',color=>K.path(ctx,{points:[[720,266],[690,266]],stroke:color||C.textDim,width:2}));
    part('refrigerant-loop','pipe',color=>K.path(ctx,{points:LOOP,stroke:color||C.blue,width:14,cap:'round',join:'round'}));
    part('outdoor-coil','coil',color=>K.path(ctx,{points:OUT,stroke:color||C.blueLt,width:12,join:'round'}));
    part('indoor-coil','coil',color=>K.path(ctx,{points:IN,stroke:color||C.blueLt,width:12,join:'round'}));
    part('compressor','compressor',color=>{
      K.marker(ctx,{x:545,y:320,rx:42,fill:C.navy,stroke:color||C.blueLt,width:4});
      K.path(ctx,{points:[[526,300],[564,320],[526,340]],closed:true,fill:color||C.blueLt,stroke:null});
    });
    part('expansion-valve','valve',color=>{
      K.path(ctx,{points:[[524,502],[550,520],[524,538]],closed:true,fill:C.navy,stroke:color||C.blueLt,width:4});
      K.path(ctx,{points:[[576,502],[550,520],[576,538]],closed:true,fill:C.navy,stroke:color||C.blueLt,width:4});
    });
    label('compressor-name','compressor',545,260,{align:'center'});
    part('compressor-leader','leader',color=>K.path(ctx,{points:[[545,266],[545,276]],stroke:color||C.blueLt,width:2}));
    label('evaporator-name','evaporator',80,580);
    label('valve-name','expansion valve',396,580);
    label('condenser-name','condenser',900,580);
    part('evaporator-leader','leader',color=>K.path(ctx,{points:[[280,550],[280,486]],stroke:color||C.blueLt,width:2}));
    part('valve-leader','leader',color=>K.path(ctx,{points:[[550,550],[550,540]],stroke:color||C.blueLt,width:2}));
    part('condenser-leader','leader',color=>K.path(ctx,{points:[[940,550],[940,526]],stroke:color||C.blueLt,width:2}));
    let x=64;
    terms.forEach(([id,text,size],i)=>{
      const outdoor=id==='outside-count'||id==='outside-share',work=id==='electricity-count',heat=id==='heat-count';
      const active=outdoor&&t>=.6&&t<3.2||work&&t>=4.2&&t<5.4||heat&&t>=6.2&&t<9.4;
      part(id,size===64?'readout':'label',color=>H.text(ctx,text,x,640,
        {size,weight:size===64?600:500,color:color||(final&&outdoor?C.coral:active?C.amber:size===64?C.text:C.textDim)}));
      x+=widths[i]+gap;
    });
    // These retained energy arrows are present at their sources at frame zero.
    HEAT.forEach(({id,a,b,path})=>part(id,'heat',color=>{
      const p=travel(path,a,b),active=t>=a&&t<b;
      K.path(ctx,{points:[[p[0]-88,p[1]],p],arrow:true,head:22,
        stroke:color||(active||id.startsWith('room-')&&t>=b?C.amber:t>=b?C.textDim:C.blue),width:10,cap:'round'});
    }));
    part('electricity-arrow','work',color=>{
      const p=travel([[630,320],[589,320]],4.2,5.2),ink=color||(t>=4.2&&t<5.2?C.amber:C.blueLt);
      K.path(ctx,{points:[[p[0]+72,p[1]],p],arrow:true,head:22,stroke:ink,width:10,cap:'round'});
      K.path(ctx,{points:[[p[0]+40,303],[p[0]+27,319],[p[0]+40,319],[p[0]+29,336]],stroke:ink,width:5});
    });
    M.arrival(ctx,F.seg(t,3,3.2),{x:400,y:440,r:35});
    const parcelColor=hot?C.amber:C.blue;
    M.mover(ctx,t,{sample:()=>({point,width:diameter,height:diameter}),echoes:0,
      color:parcelColor,outline:C.text});
    E.parts.unowned(ctx,()=>{
      [[-1,-.6],[1,-.6],[0,1]].forEach(([dx,dy])=>K.marker(ctx,{x:point[0]+dx*(3+8*gas),y:point[1]+dy*(3+8*gas),
        rx:3+5*gas,fill:C.navy,stroke:null}));
    });
    const below=point[1]<360,tx=F.clamp(point[0]-tw/2,80,1200-tw),
      ty=point[1]+(below?78:-50),edge=below?ty-35:ty+11;
    // The short stem touches both the parcel rim and its centred dark tag.

    part('parcel-tag-link','leader',color=>{
      K.path(ctx,{points:[[point[0],point[1]+(below?28:-28)],[point[0],edge]],
        stroke:color||parcelColor,width:3});
    });
    part('parcel-tag','label',color=>{
      K.box(ctx,{x:tx-8,y:ty-35,w:tw+16,h:46,radius:8,fill:C.ink});
      H.text(ctx,tag,tx,ty,{color:color||C.text});
    });
    H.note(ctx,o,note);
  });}
  K.register('physicsHeatPump',{draw});
})();
