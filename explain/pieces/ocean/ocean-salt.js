/* Sodium travels from weathered rock to the sea; water leaves without it.
   Shared page kit and Flow movers. Ocean ledger S001-S012.
   Schematic landscape, compressed geological time, average salinity. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const WATER=H.mix(C.navy,C.blue,.55);
  // Fresh river water is clearly lighter than the salt sea it runs into.
  const FRESH=H.mix(C.blue,C.blueLt,.3);
  const RIVER=[[390,462],[520,512],[720,532],[880,532],[935,550]];
  const CLOCK=Array.from({length:65},(_,i)=>[145+34*Math.sin(i*F.TAU/64),512-34*Math.cos(i*F.TAU/64)]);
  const SURFACE=Array.from({length:65},(_,i)=>[730+i*550/64,420+5*Math.sin(i*Math.PI/8)]);
  const stages=[[0,'Rain, rock, river and sea'],[.6,'1. Rain is slightly acidic'],
    [2.6,'2. Over very long times, rock breaks down'],[5,'3. A river carries it to the sea'],
    [7.6,'4. The sun lifts out only water'],[10.2,'5. Salt also settles into the seafloor'],
    [12.2,'6. In balance: about 35 g per kg']];
  // Rounded water silhouettes, with a tip at the top and no straight base.
  function drop(ctx,point,r,color){
    const [x,y]=point;
    ctx.beginPath();ctx.moveTo(x,y-r*1.3);
    ctx.bezierCurveTo(x-r*.35,y-r*.6,x-r,y-r*.05,x-r,y+r*.35);
    ctx.bezierCurveTo(x-r,y+r*1.3,x+r,y+r*1.3,x+r,y+r*.35);
    ctx.bezierCurveTo(x+r,y-r*.05,x+r*.35,y-r*.6,x,y-r*1.3);
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
    ctx.strokeStyle=C.blueLt;ctx.lineWidth=2;ctx.stroke();
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,travel=(path,a,b)=>M.moverPoint(path,F.seg(t,a,b));
    const active=(a,b)=>t>=a&&t<b;
    const ion=t<5?travel([[330,462],[390,462]],3.8,5):
      travel([...RIVER.slice(0,3),[805,550],[935,550]],5,6.3);
    const clock=travel(CLOCK,2.6,3.8);
    const soak=F.seg(t,2.6,3.8),split=F.seg(t,3.8,5);
    const rain=t<2.6?travel([[190,207],[190,275]],1.6,2.6):travel([[190,275],[215,340]],2.6,3.8);
    const co2=t<1.6?travel([[400,275],[300,275],[245,245],[190,207]],.6,1.6):rain;
    const flow=travel([[560,532],[720,532]],6.3,7.6);
    const vaporDrops=Array.from({length:3},(_,i)=>{
      const x=1260-i*44,u=(x-730)*64/550,j=Math.floor(u);
      const y=F.lerp(SURFACE[j][1],SURFACE[j+1][1],u-j)-20*1.0625;
      return t<8.25?travel([[x,y],[x,200]],7.6,8.25):
        travel([[x,200],[695-i*65,200]],8.25,8.9);
    }),vapor=vaporDrops[0];
    const exit=travel([[800,455],[800,627]],10.2,11.5);
    const gauge=F.seg(t,12.2,13.4);
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,w)=>ctx.measureText(full).width<=w?full:short;
    const panelW=Math.max(380,ctx.measureText('g of salt per kg').width+28);
    const refillX=panelW>400?570:700;
    const refill=travel([[refillX,265],[refillX,414]],8.9,10.2);
    const waterWidth=ctx.measureText('water').width;
    const co2Width=ctx.measureText('CO2').width;
    const rockNote=fit('over very long times','very long times',360);
    const note=fit('Schematic. Sizes and times not to scale. 35 is an average.',
      'Schematic; not to scale. 35: average.',1152);
    const stage=fit(stages.filter(([at])=>t>=at).at(-1)[1],
      t<5?'2. Rock breaks down over long times':t<12.2?'5. Salt enters seafloor sediment':'6. In balance: about 35 g per kg',1152);
    ctx.restore();
    H.title(ctx,o,'Why the ocean is salty');H.stage(ctx,o,stage);
    H.part(ctx,o,'hillside','terrain',hot=>K.path(ctx,{
      points:[[64,401],[142,318],[244,350],[344,374],[430,393],[526,407],[730,420],[850,615],[850,658],[64,658]],
      closed:true,fill:hot||C.tealDk,stroke:hot||C.teal,width:3}));
    H.part(ctx,o,'sea','water',hot=>{
      K.path(ctx,{points:[...SURFACE,[1280,658],[730,658]],closed:true,fill:hot||WATER,stroke:null});
      K.path(ctx,{points:SURFACE,stroke:hot||C.blueLt,width:3});
    });
    H.part(ctx,o,'river','water',hot=>K.path(ctx,{
      points:[[375,380],[520,402],[730,420],[730,585],[520,565],[375,515]],
      closed:true,fill:hot||FRESH,stroke:null}));
    H.part(ctx,o,'sediment','sediment',hot=>{
      K.path(ctx,{points:[[730,615],[900,622],[1080,615],[1280,622],[1280,658],[730,658]],
        closed:true,fill:hot||C.tealDk,stroke:null});
      K.path(ctx,{points:[[730,615],[900,622],[1080,615],[1280,622]],stroke:hot||C.teal,width:3});
    });
    H.part(ctx,o,'cloud','cloud',hot=>{
      K.box(ctx,{x:95,y:209,w:630,h:44,radius:22,fill:hot||C.indigo,stroke:null});
      [[142,210,43],[205,201,51],[272,212,40],[483,214,38],[565,210,42],[635,210,42],[695,224,32]].forEach(([x,y,rx])=>
        K.marker(ctx,{x,y,rx,ry:rx*.7,fill:hot||C.indigo,stroke:null}));
    });
    H.part(ctx,o,'sun','sun',hot=>K.marker(ctx,{x:920,y:180,rx:46,fill:hot||C.blueLt,stroke:null}));
    H.part(ctx,o,'weathered-grain','rock',hot=>{
      K.path(ctx,{points:[[254,482],[259,503],[372,522],[384,505]],
        stroke:hot||C.teal,width:2,cap:'round',join:'round'});
      const fragments=[[[276,425],[326,410],[329,458],[278,485]],
        [[326,410],[382,430],[380,485],[329,458]],[[278,485],[329,458],[380,485],[324,515]]];
      fragments.forEach((points,i)=>{
        const to=[[279,485],[312,490],[350,494]][i],from=[330,462];
        const at=M.moverPoint([from,to],split),scale=F.lerp(1,.3,split);
        K.path(ctx,{points:points.map(([x,y])=>[at[0]+(x-from[0])*scale,at[1]+(y-from[1])*scale]),
          closed:true,fill:hot||H.mix(C.teal,C.tealDk,split),stroke:hot||C.tealLt,width:2});
      });
    });
    H.part(ctx,o,'clock','clock',hot=>{
      K.marker(ctx,{x:145,y:512,rx:48,fill:C.navy,stroke:hot||C.tealLt,width:3});
      K.path(ctx,{points:[[145,512],clock],stroke:hot||(active(2.6,3.8)?C.amber:C.textDim),width:6,cap:'round'});
    });
    H.part(ctx,o,'weathering-time','label',hot=>H.text(ctx,rockNote,64,607,{color:hot||C.textDim}));
    H.part(ctx,o,'river-fresh','readout',hot=>H.text(ctx,'fresh',515,460,
      {size:56,weight:600,color:hot||(active(6.3,7.6)?C.amber:C.text)}));
    H.part(ctx,o,'river-through','label',hot=>H.text(ctx,'water flows on',430,628,{color:hot||C.textDim}));
    H.part(ctx,o,'salinity-plate','gauge',hot=>K.box(ctx,{
      x:920-panelW/2,y:230,w:panelW,h:147,radius:16,fill:C.navy,
      stroke:hot||(active(12.2,13.4)?H.mix(C.tealDk,C.amber,gauge):C.tealDk),width:3}));
    H.part(ctx,o,'sea-about','label',hot=>H.text(ctx,'about',920,261,{align:'center',color:hot||(active(12.2,13.4)?C.amber:C.textDim)}));
    H.part(ctx,o,'sea-salinity','readout',hot=>H.text(ctx,'35',920,323,
      {size:64,weight:600,align:'center',color:hot||(t>=13.4?C.coral:active(12.2,13.4)?C.amber:C.textDim)}));
    H.part(ctx,o,'sea-units','label',hot=>H.text(ctx,'g of salt per kg',920,365,{align:'center',color:hot||(active(12.2,13.4)?C.amber:C.textDim)}));
    H.part(ctx,o,'sediment-name','label',hot=>H.text(ctx,'sediment',1216,650,{align:'right',color:hot||C.textDim}));
    // The raindrop and its dissolved gas shrink into the rock together.
    E.parts.unowned(ctx,()=>{
      if(soak<1){
        ctx.save();ctx.translate(rain[0],rain[1]);ctx.scale(1-soak,1-soak);
        drop(ctx,[0,0],55,active(1.6,3.8)?C.amber:WATER);ctx.restore();
        ctx.save();
        if(t>=1.6)ctx.clip();
        K.box(ctx,{x:co2[0]-co2Width/2-10,y:co2[1]-22,w:co2Width+20,h:52,radius:12,
          fill:C.navy,stroke:active(.6,1.6)?C.amber:C.blueLt,width:2});
        H.text(ctx,'CO2',co2[0],co2[1]+18,{align:'center',color:C.text});ctx.restore();
      }
      drop(ctx,refill,29,active(8.9,10.2)?C.amber:WATER);
      vaporDrops.forEach(point=>drop(ctx,point,20,active(7.6,8.9)?C.amber:WATER));
      H.text(ctx,'water',vapor[0]-waterWidth-30,160+.85*(vapor[1]-200),
        {color:active(7.6,8.9)?C.amber:C.textDim});
    });
    H.part(ctx,o,'flowing-water','flow',hot=>K.path(ctx,{
      points:[[flow[0]-62,flow[1]],flow],arrow:true,head:19,
      stroke:hot||(active(6.3,7.6)?C.amber:C.blueLt),width:8}));
    M.mover(ctx,t,{point:ion,label:'Na+',size:36,minWidth:100,height:100,echoes:0,
      color:active(3.8,6.3)?C.amber:t<3.8?C.tealDk:C.blue,outline:t<3.8?C.teal:C.blueLt});
    M.mover(ctx,t,{point:exit,label:'salt',size:36,minWidth:104,height:48,echoes:0,
      color:active(10.2,11.5)?C.amber:C.tealDk,outline:C.teal});
    M.arrival(ctx,F.seg(t,11.5,12.2),{x:734,y:601,w:134,h:53},{color:C.amber});
    H.note(ctx,o,note);
  });}
  K.register('oceanSalt',{draw});
})();
