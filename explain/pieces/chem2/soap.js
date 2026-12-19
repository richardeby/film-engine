/* Soap loosens an attached grease layer into coated drops carried by water.
   Shared direct page zoom and retained grease pieces; schematic, M001-M014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const OIL=H.mix(C.amber,C.ink,.58),WATER=H.mix(C.blue,C.ink,.55),FOCUS={x:714,y:430,w:70,h:74};
  const stages=[[0,'1. Water alone runs past the grease'],[1.6,'2. Soap joins the water'],
    [2.6,'Zoom in: the edge of the grease'],[3.2,'3. Tails push into the grease'],
    [9.2,'4. A scrub lifts a piece loose'],[10.2,'5. Coated, water can carry it off'],
    [12.2,'Zoom out'],[12.8,'6. The rinse carries it away'],
    [13.8,'Tails in, heads out: grease rinses away']];
  function molecule(c,x,y,angle,length=116,r=20,hot){
    c.save();c.translate(x,y);c.rotate(angle);
    const wave=Math.min(5,length*.045);
    K.path(c,{points:[[r-2,0],[length*.29,0],[length*.41,-wave],[length*.53,wave],
      [length*.66,-wave],[length*.78,wave],[length,0]],stroke:hot||C.amber,width:r<10?2.5:6});
    K.marker(c,{x:0,y:0,rx:r,fill:C.tealDk,stroke:hot||C.blueLt,width:r<10?1.5:3});
    c.restore();
    if(r>=18)H.text(c,'−',x,y+12,{align:'center',color:hot||C.text});
    else K.path(c,{points:[[x-r*.4,y],[x+r*.4,y]],stroke:hot||C.text,width:1.5});
  }
  function focus(c,o){H.part(c,o,'grease-edge','edge',hot=>
    K.box(c,{...FOCUS,radius:10,fill:null,stroke:hot||(o.clock>=13.8?C.dusk:C.amber),
      alpha:o.clock>=13.8?.18:1,width:3}));}
  function edgeFocus(c,o){H.part(c,o,'grease-edge','edge',hot=>{
    K.box(c,{...FOCUS,radius:8,fill:WATER,stroke:hot||C.amber,width:2});
    K.path(c,{points:[[714,458],[784,454],[784,504],[714,504]],closed:true,fill:hot||OIL,stroke:null});
    K.path(c,{points:[[714,458],[784,454]],stroke:hot||C.amber,width:2});
    [730,750,770].forEach(x=>molecule(c,x,449,Math.PI/2,43,4,hot));
  });}
  function outer(c,o){
    const t=o.clock,soap=F.seg(t,1.6,2.6),rinse=F.seg(t,12.8,13.8);
    H.part(c,o,'plate','plate',hot=>{
      K.path(c,{points:[[80,445],[145,500],[1135,500],[1200,445],[1218,470],
        [1165,550],[115,550],[62,470]],closed:true,fill:hot||C.dusk,stroke:hot||C.blueLt,width:4});
      K.path(c,{points:[[80,445],[145,500],[1135,500],[1200,445]],stroke:hot||C.blueLt,width:7});
    });
    H.part(c,o,'water-band','water',hot=>{
      K.path(c,{points:[[70,325],[145,380],[1080,380],[1135,360],[1200,320],[1243,360],
        [1243,557],[1207,557],[1207,461],[1200,445],[1135,500],[145,500],[80,445]],
        closed:true,fill:hot||WATER,stroke:null});
      K.path(c,{points:[[70,325],[145,380],[1080,380],[1135,360],[1200,320],[1243,360]],stroke:hot||C.blue,width:4});
    });
    H.part(c,o,'water-current','flow',hot=>{
      const p=F.seg(t,.6,1.6),q=M.moverPoint([[110,421],[390,473],[445,415],
        [775,415],[840,470],[1125,420]],p,{ease:'linear'});
      [0,1,2].forEach(j=>K.marker(c,{x:q[0]-j*24,y:q[1],rx:10-j*2,ry:6,fill:hot||C.blueLt}));
    });
    const sq=M.moverPoint([[340,322],[395,405],[470,414]],soap,{ease:'linear'});
    H.part(c,o,'soap-drop','soap',hot=>K.marker(c,{x:sq[0],y:sq[1],rx:22+soap*30,
      ry:30-soap*20,fill:hot||C.tealLt}));
    // Three touching tiles form one flat spot. The same tiles leave intact.
    [0,1,2].forEach(i=>{
      const home=[450+i*106.6667,440],q=M.moverPoint([[home[0]+53.3333,470],
        [830+i*105,440],[940+i*120,i===2?404:440]],rinse,{ease:'linear'});
      const contour=Array.from({length:96},(_,j)=>{
        const a=j*Math.PI/48,cs=Math.cos(a),sn=Math.sin(a);
        const rect=Math.min(53.3333/(Math.abs(cs)||1e-9),30/(Math.abs(sn)||1e-9));
        const oval=1/Math.hypot(cs/49,sn/41);
        return M.moverPoint([[q[0]+cs*rect,q[1]+sn*rect],
          [q[0]+cs*oval,q[1]+sn*oval]],rinse,{ease:'linear'});
      });
      H.part(c,o,'rinse-drop-'+(i+1),'grease',hot=>{
        K.path(c,{points:contour,closed:true,fill:hot||OIL,stroke:null});
        if(!rinse)K.path(c,{points:[[home[0],440],[home[0]+35,437],
          [home[0]+70,443],[home[0]+106.6667,440]],stroke:hot||C.amber,width:3,smooth:true});
      });
      H.part(c,o,'outer-coating-'+(i+1),'molecules',hot=>{
        for(let j=0;j<8;j++){
          const startAngle=Math.atan2(-38,-45+j*90/7),wrap=F.seg(rinse,.3,1);
          const angle=M.moverPoint([[startAngle,0],[-Math.PI/2+j*Math.PI/4,0]],wrap,{ease:'linear'})[0];
          const cs=Math.cos(angle),sn=Math.sin(angle);
          const rect=Math.min(53.3333/(Math.abs(cs)||1e-9),30/(Math.abs(sn)||1e-9));
          const oval=1/Math.hypot(cs/49,sn/41);
          const radius=M.moverPoint([[rect+8,0],[oval+8,0]],rinse,{ease:'linear'})[0];
          const homeHead=[sq[0]+Math.cos(j*Math.PI/4)*19,sq[1]+Math.sin(j*Math.PI/4)*14];
          const head=M.moverPoint([homeHead,[q[0]+cs*radius,q[1]+sn*radius]],soap,{ease:'linear'});
          const target=M.moverPoint([[sq[0],sq[1]],q],soap,{ease:'linear'});
          molecule(c,...head,Math.atan2(target[1]-head[1],target[0]-head[0]),20+rinse*22,5,hot);
        }
      });
    });
    focus(c,o);
    H.part(c,o,'water-name','label',hot=>H.text(c,'water',175,414,{color:hot||C.text}));
    H.part(c,o,'soap-name','label',hot=>H.text(c,'soap',sq[0]+76,sq[1]-20,{color:hot||C.text}));
    H.part(c,o,'grease-name','label',hot=>H.text(c,rinse>0?'clean plate':'grease',610,rinse>0?548:493,
      {align:'center',color:hot||C.text}));
  }
  function inside(c,o){
    const t=F.clamp(o.clock,3.2,12.2),lift=F.seg(t,9.2,10.2),firstFlow=F.seg(t,10.2,11.2),second=F.seg(t,11.2,12.2);
    H.part(c,o,'inner-water','water',hot=>K.box(c,{x:60,y:160,w:1160,h:392,radius:0,fill:hot||WATER,stroke:null}));
    H.part(c,o,'inner-plate','plate',hot=>{
      K.box(c,{x:60,y:552,w:1160,h:44,radius:0,fill:hot||C.dusk,stroke:null});
      K.path(c,{points:[[60,552],[1220,552]],stroke:hot||C.blueLt,width:4});
    });
    H.part(c,o,'inner-grease','grease',hot=>{
      const left=[[60,460],[135,454],[210,461],[285,451],[360,459],[435,452],[510,452]];
      const right=[[1110,452],[1165,457],[1220,451]];
      for(const points of [left,right]){
        K.path(c,{points:[...points,[points.at(-1)[0],552],[points[0][0],552]],closed:true,fill:hot||OIL,stroke:null});
        K.path(c,{points,stroke:hot||C.amber,width:3,smooth:true});
      }
    });
    H.part(c,o,'waiting-micelle','molecules',hot=>{
      for(let j=0;j<8;j++){const a=j*Math.PI/4;
        molecule(c,1180+Math.cos(a)*27,240+Math.sin(a)*27,a+Math.PI,25,8,hot);}
    });
    H.part(c,o,'reference-molecule','molecule',hot=>molecule(c,680,184,2.2,120,20,hot));
    H.part(c,o,'head-name','label',hot=>H.text(c,'head: drawn to water',635,196,{align:'right',color:hot||C.text}));
    H.part(c,o,'tail-name','label',hot=>H.text(c,'tail: drawn to oil',575,260,{align:'right',color:hot||C.text}));
    H.part(c,o,'molecule-leaders','leader',hot=>{
      K.path(c,{points:[[640,183],[656,183]],stroke:hot||C.textDim,width:2});
      K.path(c,{points:[[617,264],[583,264]],stroke:hot||C.textDim,width:2});
    });
    const scrub=M.moverPoint([[530,548],[790,548],[1070,548]],(lift+second)/2,{ease:'linear'});
    H.part(c,o,'rinse-arrow','flow',hot=>K.path(c,{points:[[925,183],[1185,183],
      [1165,168],[1185,183],[1165,198]],stroke:hot||(t>=10.2?C.amber:C.textDim),width:5}));
    for(let i=0;i<2;i++){
      const release=i?second:lift,home=[660+i*300,502];
      const peel=F.seg(release,0,.55),wrap=F.seg(release,.55,1);
      const q=i?M.moverPoint([home,[1040,395]],peel,{ease:'linear'}):
        (t<10.2?M.moverPoint([home,[660,395]],peel,{ease:'linear'}):
          M.moverPoint([[660,395],[770,340]],firstFlow,{ease:'linear'}));
      // Polar contours keep tails within the same convex piece as it rounds.
      // Initial tiles meet with no gap or seam: the plate supports a layer.
      const contour=Array.from({length:96},(_,j)=>{
        const a=j*Math.PI/48,cs=Math.cos(a),sn=Math.sin(a);
        const radius=Math.min(150/(Math.abs(cs)||1e-9),50/(Math.abs(sn)||1e-9));
        return M.moverPoint([[q[0]+cs*radius,q[1]+sn*radius],
          [q[0]+cs*98,q[1]+sn*98]],release,{ease:'linear'});
      });
      H.part(c,o,'inner-drop-'+(i+1),'grease',hot=>{
        K.path(c,{points:contour,closed:true,fill:hot||OIL,stroke:null});
        if(release>0)K.path(c,{points:contour,closed:true,stroke:hot||C.amber,width:2});
        else K.path(c,{points:[[home[0]-150,452],[home[0]-75,449],[home[0],452],
          [home[0]+75,455],[home[0]+150,452]],stroke:hot||C.amber,width:3,smooth:true});
      });
      for(let j=0;j<8;j++){
        const topX=-136+j*272/7,startAngle=Math.atan2(-74,topX),endAngle=-Math.PI/2+j*Math.PI/4;
        const a=M.moverPoint([[startAngle,0],[endAngle,0]],wrap,{ease:'linear'})[0];
        const cs=Math.cos(a),sn=Math.sin(a),radius=Math.min(150/(Math.abs(cs)||1e-9),50/(Math.abs(sn)||1e-9));
        const r=M.moverPoint([[radius+24,0],[122,0]],release,{ease:'linear'})[0];
        const target=[q[0]+cs*r,q[1]+sn*r],traveler=[1,3,5].indexOf(j),n=i*3+traveler;
        const p=traveler<0?1:F.seg(t,3.2+n,4.2+n),initial=traveler<0?target:[85+n*184,337];
        const point=M.moverPoint([initial,target],p,{ease:'linear'});
        const angle=M.moverPoint([[0,0],[a+Math.PI,0]],p,{ease:'linear'})[0];
        H.part(c,o,'molecule-'+(i*8+j+1),'molecule',hot=>molecule(c,...point,angle,110,20,hot));
      }
    }
    H.part(c,o,'scrub','scrub',hot=>K.path(c,{points:[[scrub[0]-38,scrub[1]],
      [scrub[0]+38,scrub[1]],[scrub[0]+19,scrub[1]-14]],
      stroke:hot||((t>=9.2&&t<10.2)||(t>=11.2&&t<12.2)?C.amber:C.textDim),width:5}));
    H.part(c,o,'scrub-name','label',hot=>H.text(c,'scrub',scrub[0],590,{align:'center',color:hot||C.textDim}));
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[2.6,3.2,3.2001,12.1998,12.2,12.8],
      from:{draw:c=>outer(c,o),focus:c=>edgeFocus(c,o)},focus:FOCUS,
      frame:{x:48,y:154,w:1184,h:450},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'How soap lifts grease');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        H.part(c,o,'orientation-caption','label',hot=>H.text(c,'tails in, heads out',640,650,
          {align:'center',size:52,color:hot||(o.clock>=9.2?C.amber:C.textDim)}));
        H.note(c,o,'Schematic: molecules enlarged; real droplets hold many more.');
      }});
  });}
  K.register('chem2Soap',{draw},{prefix:'chem2'});
})();
