/* Contact and separation move charge from carpet onto an insulated person.
   Three sourced examples, then a discharge into metal. Shared Flow movers
   and a retained arm transformation; physics2 ledger E001-E018. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const TRANSFERS=[
    {start:0.6,end:2.0,path:[[364,614],[400,584],[402,495],[411,344]]},
    {start:3.3,end:4.7,path:[[424,614],[442,584],[434,482],[411,344]]},
    {start:6.0,end:7.4,path:[[464,614],[449,584],[430,482],[411,344]]}];
  const SPARK=[[658,375],[670,363],[678,386],[688,364],[698,382],[710,375],[742,375]];
  const stages=[[0,'Dry winter air, rubber soles, carpet'],
    [0.6,'1. Each step moves electrons onto you'],
    [3.3,'2. Rubber soles keep the charge on you'],
    [6.0,'3. No surface water film: charge builds'],
    [8.7,'4. Your hand nears a metal knob'],
    [10.5,'5. The air gap breaks down: a spark'],
    [12.0,'The charge leaves in one brief spark']];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,discharged=t>=11.9;
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,w)=>ctx.measureText(full).width<=w?full:short;
    const ladder=[
      fit('35,000 V dry air','≈35,000V dry',382),
      fit('3,000 V you feel it','≈3,000V feel',382),
      fit('1,500 V humid air','≈1,500V humid',382)];
    const direction=fit('carpet → you (common case)','carpet → you: common case',700);
    const note=['Schematic. Typical values, ESD Association; ladder not to scale.',
      'Schematic. Typical ESDA values; ladder not to scale.',
      'Schematic. Typical ESDA V; not to scale.'].find(s=>ctx.measureText(s).width<=1152);
    const numberX=650+ctx.measureText('about ').width;
    ctx.restore();
    // Each arrival lights the body's charge; the ladder marker then climbs to the next sourced example.
    const MARK=[[2.1,3.1],[4.8,5.8],[7.5,8.5]],RUNGS=[610,580,526,472];
    const arrived=t>=7.4?3:t>=4.7?2:t>=2.0?1:0;
    const level=discharged?0:t>=8.5?3:t>=5.8?2:t>=3.1?1:0;
    let markerY=RUNGS[0];MARK.forEach(([a,b],i)=>{if(t>=a)markerY=F.lerp(RUNGS[i],RUNGS[i+1],F.smooth(F.seg(t,a,b)));});
    const voltage=['0 V','1,500 V','3,000 V','35,000 V'][level];
    const tick=MARK.some(([a,b])=>t>=a&&t<b+.4);
    const reached=[t>=8.5,t>=5.8,t>=3.1];
    H.title(ctx,o,'Why winter shocks you');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    H.part(ctx,o,'winter-air','label',hot=>H.text(ctx,'heated winter air: dry',1216,180,{align:'right',color:hot||C.textDim}));
    H.part(ctx,o,'voltage-name','label',hot=>H.text(ctx,'charge on you (typical)',1216,232,{align:'right',color:hot||C.textDim}));
    H.part(ctx,o,'voltage','readout',hot=>{
      const color=hot||(discharged?C.coral:tick?C.amber:C.text);
      // The qualifier and digits keep fixed positions, including the zero state.
      H.text(ctx,level?'about':'',650,300,{color});
      H.text(ctx,voltage,numberX,300,{size:60,weight:600,color});
    });
    [484,538,592].forEach((y,i)=>{
      H.part(ctx,o,'ladder-row-'+(i+1),'label',hot=>H.text(ctx,ladder[i],834,y,
        {color:hot||(reached[i]?(tick&&level===3-i?C.amber:C.text):C.textDim)}));
    });
    H.part(ctx,o,'ladder','scale',hot=>{
      K.path(ctx,{points:[[812,467],[812,575]],stroke:hot||C.blue,width:3});
      [472,526,580].forEach(y=>K.path(ctx,{points:[[805,y],[820,y]],stroke:hot||C.blueLt,width:3}));
    });
    H.part(ctx,o,'ladder-marker','marker',hot=>K.marker(ctx,{x:812,
      y:markerY,rx:7,fill:hot||(tick?C.amber:C.text)}));
    H.part(ctx,o,'door','door',hot=>{
      K.box(ctx,{x:760,y:340,w:24,h:262,radius:3,fill:C.navy,stroke:hot||C.blue,width:3});
      K.path(ctx,{points:[[742,375],[760,375]],stroke:hot||C.textDim,width:12});
    });
    H.part(ctx,o,'knob','metal',hot=>K.marker(ctx,{x:742,y:375,rx:34,fill:hot||C.textDim,stroke:C.blueLt,width:3}));
    H.part(ctx,o,'knob-name','label',hot=>H.text(ctx,'metal knob',850,385,{color:hot||C.text}));
    H.part(ctx,o,'knob-leader','leader',hot=>K.path(ctx,{points:[[850,395],[800,395],[773,385]],stroke:hot||C.textDim,width:2}));
    H.part(ctx,o,'person','person',hot=>{
      K.path(ctx,{points:[[389,244],[388,259],[366,286],[366,425],[383,451],
        [354,584],[391,584],[415,469],[427,584],[465,584],[447,442],[451,299],
        [432,277],[425,257],[425,237]],closed:true,fill:hot||C.indigo,stroke:hot||C.blueLt,width:3});
      K.marker(ctx,{x:407,y:188,rx:42,ry:45,fill:hot||C.blueLt});
      K.path(ctx,{points:[[440,176],[458,190],[440,197]],closed:true,fill:hot||C.blueLt,stroke:null});
      K.path(ctx,{points:[[389,230],[389,259],[423,259],[423,228]],closed:true,fill:hot||C.blueLt,stroke:null});
      K.marker(ctx,{x:435,y:177,rx:3,fill:C.navy});
    });
    H.part(ctx,o,'rubber-soles','sole',hot=>{
      K.box(ctx,{x:345,y:584,w:62,h:22,radius:4,fill:hot||C.ink,stroke:hot||C.blueLt,width:3});
      K.box(ctx,{x:423,y:584,w:70,h:22,radius:4,fill:hot||C.ink,stroke:hot||C.blueLt,width:3});
    });
    H.part(ctx,o,'sole-name','label',hot=>H.text(ctx,'rubber sole',350,558,{align:'right',color:hot||C.text}));
    H.part(ctx,o,'sole-leader','leader',hot=>K.path(ctx,{points:[[350,564],[350,584]],stroke:hot||C.textDim,width:2}));
    H.part(ctx,o,'carpet','carpet',hot=>{
      K.box(ctx,{x:64,y:606,w:1152,h:52,radius:3,fill:C.indigo,stroke:hot||C.blue,width:2});
      for(let x=78;x<1216;x+=26)K.path(ctx,{points:[[x,606],[x+6,601],[x+12,606]],stroke:hot||C.blue,width:2});
    });
    H.part(ctx,o,'carpet-name','label',hot=>H.text(ctx,'carpet',84,646,{color:hot||C.text}));
    H.part(ctx,o,'direction','label',hot=>H.text(ctx,direction,516,646,{color:hot||C.textDim}));
    H.part(ctx,o,'carpet-charge','charge',hot=>{
      for(let i=0;i<6;i++)H.text(ctx,'+',310+30*i,646,{align:'center',color:hot||
        (t>=TRANSFERS[Math.floor(i/2)].start?C.text:C.blue)});
    });
    H.part(ctx,o,'sole-charge','charge',hot=>K.path(ctx,{points:[[434,572],[460,572]],
      stroke:hot||(!discharged&&arrived?C.amber:C.blue),width:5}));
    H.part(ctx,o,'body-charge','charge',hot=>{
      [[376,555,1],[445,555,1],[389,478,2],[426,414,2],[394,308,3],[416,365,3]].forEach(([x,y,at])=>
        K.path(ctx,{points:[[x-13,y],[x+13,y]],stroke:hot||(!discharged&&arrived>=at?C.amber:C.blue),width:5}));
    });
    M.transformation(ctx,t-8.5,{duration:1.8,hold:.2,
      stages:[{label:'Hand at side'},{label:'Hand near metal'}],draw(c,s){
        const q=s.from===1?1:s.p,angle=F.lerp(Math.PI/2,Math.atan2(95,183),q);
        const end=[463+Math.hypot(183,95)*Math.cos(angle),280+Math.hypot(183,95)*Math.sin(angle)];
        H.part(c,o,'arm','arm',hot=>{
          K.path(c,{points:[[463,280],end],stroke:hot||C.blueLt,width:24,cap:'round'});
          K.marker(c,{x:end[0],y:end[1],rx:12,fill:hot||C.blueLt});
        });
        H.part(c,o,'hand-charge','charge',hot=>{
          // Arm and its retained surface marks form one changing object.
          [0,1,2].forEach(i=>{
            const d=F.lerp(50+i*65,144+i*26,q),x=463+d*Math.cos(angle),y=280+d*Math.sin(angle);
            K.path(c,{points:[[x-13,y],[x+13,y]],stroke:hot||(!discharged&&arrived>=i+1?C.amber:C.blue),width:5});
          });
        });
      }});
    H.part(ctx,o,'spark-mark','spark',hot=>K.path(ctx,{points:SPARK.slice(0,6),
      stroke:hot||(discharged?C.coral:C.blue),width:discharged?6:2}));
    H.part(ctx,o,'carpet-electrons','charge',hot=>{
      TRANSFERS.forEach(({path,start})=>K.marker(ctx,{x:path[0][0],y:path[0][1],rx:5,fill:hot||(t<start?C.textDim:C.blue)}));
    });
    TRANSFERS.forEach(transfer=>M.mover(ctx,t,{...transfer,label:'e−',echoes:0}));
    M.mover(ctx,t,{start:10.5,end:11.9,path:SPARK,echoes:0,color:C.coral,outline:C.coral});
    H.note(ctx,o,note);
  });}
  K.register('physics2StaticShock',{draw});
})();
