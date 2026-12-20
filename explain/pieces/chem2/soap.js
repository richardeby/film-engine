/* Soap loosens an attached grease layer into coated drops carried by water.
   Shared direct page zoom and retained grease pieces; schematic, M001-M014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const OIL=H.mix(C.amber,C.ink,.58),WATER=H.mix(C.blue,C.ink,.55),FOCUS={x:724,y:430,w:70,h:54};
  const stages=[[0,'1. Water alone runs past the grease'],[1.6,'2. Soap joins the water'],
    [2.6,'Zoom in: the edge of the grease'],[3.2,'3. Tails push into the grease'],
    [9.2,'4. A scrub lifts a piece loose'],[10.2,'5. Coated, water can carry it off'],
    [12.2,'Zoom out'],[12.8,'6. The rinse carries it away'],
    [13.8,'Tails in, heads out: grease rinses away']];
  function molecule(c,x,y,angle,length=116,r=20,hot){
    c.save();c.translate(x,y);c.rotate(angle);
    const wave=Math.min(3,length*.035);
    K.path(c,{points:[[r-2,0],[length*.29,0],[length*.41,-wave],[length*.53,wave],
      [length*.66,-wave],[length*.78,wave],[length,0]],stroke:hot||C.amber,width:r<10?2.5:6});
    K.marker(c,{x:0,y:0,rx:r,fill:C.tealDk,stroke:hot||C.blueLt,width:r<10?1.5:3});
    c.restore();
    if(r>=18)H.text(c,'−',x,y+12,{align:'center',color:hot||C.text});
    else K.path(c,{points:[[x-r*.4,y],[x+r*.4,y]],stroke:hot||C.text,width:1.5});
  }
  // Arc length on an offset rounded rectangle, measured from the top midpoint.
  // A fixed ordered set of slots spreads around the SAME convex grease piece.
  function rimPoint(a,b,r,s){
    const sign=s<0?-1:1,A=a-r,B=b-r;let d=Math.abs(s),x,y,nx,ny;
    if(d<=A){x=d;y=-b;nx=0;ny=-1;}
    else if((d-=A)<=Math.PI*r/2){const t=-Math.PI/2+d/r;x=A+r*Math.cos(t);y=-B+r*Math.sin(t);nx=Math.cos(t);ny=Math.sin(t);}
    else if((d-=Math.PI*r/2)<=2*B){x=a;y=-B+d;nx=1;ny=0;}
    else if((d-=2*B)<=Math.PI*r/2){const t=d/r;x=A+r*Math.cos(t);y=B+r*Math.sin(t);nx=Math.cos(t);ny=Math.sin(t);}
    else {d-=Math.PI*r/2;x=A-d;y=b;nx=0;ny=1;}
    return {x:x*sign,y,nx:nx*sign,ny};
  }
  function coatingSlots(x,y,p,scale=1,spacing=56){
    const a=180-82*p,b=50+48*p,r=98*p,offset=24;
    const step=spacing+(Math.PI*2*122/7-spacing)*p;
    const slots=Array.from({length:7},(_,j)=>({...rimPoint(a+offset,b+offset,r+offset,(j-3)*step),length:110}));
    // Stop normal rays before their common interior point. This keeps the
    // wavy tails distinct while the corners round, as well as at the endpoints.
    for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
      const u=slots[i],v=slots[j],dx=v.x-u.x,dy=v.y-u.y,det=u.nx*v.ny-u.ny*v.nx;
      if(Math.abs(det)>1e-8){
        const du=(dx*v.ny-dy*v.nx)/det,dv=(dx*u.ny-dy*u.nx)/det;
        if(du<0&&dv<0&&-du<u.length+12&&-dv<v.length+12){
          if(-du>=-dv)u.length=Math.min(u.length,-du-16);
          else v.length=Math.min(v.length,-dv-16);
        }
      }else if(u.nx*v.nx+u.ny*v.ny<-.99&&Math.abs(dx*u.ny-dy*u.nx)<12){
        const gap=Math.hypot(dx,dy)/2-16;u.length=Math.min(u.length,gap);v.length=Math.min(v.length,gap);
      }
    }
    return slots.map(q=>({x:x+q.x*scale,y:y+q.y*scale,angle:Math.atan2(-q.ny,-q.nx),length:q.length*scale}));
  }
  function greasePiece(c,x,y,p,scale,hot){
    const a=(180-82*p)*scale,b=(50+48*p)*scale,r=98*p*scale;
    K.box(c,{x:x-a,y:y-b,w:a*2,h:b*2,radius:r,fill:hot||OIL,stroke:p?hot||C.amber:null,width:2});
    if(!p)K.path(c,{points:[[x-a,y-b],[x-a/2,y-b-3],[x,y-b],[x+a/2,y-b+3],[x+a,y-b]],stroke:hot||C.amber,width:3,smooth:true});
  }
  function focus(c,o){H.part(c,o,'grease-edge','edge',hot=>
    K.box(c,{...FOCUS,radius:10,fill:null,stroke:hot||(o.clock>=13.8?C.dusk:C.amber),
      strokeAlpha:o.clock>=13.8?.18:1,width:3}));}
  function edgeFocus(c,o){H.part(c,o,'grease-edge','edge',hot=>{
    K.box(c,{...FOCUS,radius:8,fill:WATER,stroke:hot||C.amber,width:2});
    K.path(c,{points:[[724,452],[794,448],[794,484],[724,484]],closed:true,fill:hot||OIL,stroke:null});
    K.path(c,{points:[[724,452],[794,448]],stroke:hot||C.amber,width:2});
    [738,762,786].forEach(x=>molecule(c,x,443,Math.PI/2,35,5,hot));
  });}
  function outer(c,o){
    const t=o.clock,soap=F.seg(t,1.6,2.6),rinse=F.seg(t,12.8,13.8);
    H.part(c,o,'plate','plate',hot=>{
      K.marker(c,{x:640,y:579,rx:205,ry:12,fill:hot||C.tealDk});
      K.marker(c,{x:640,y:434,rx:550,ry:153,fill:hot||C.dusk,stroke:hot||C.blueLt,width:3});
      K.marker(c,{x:640,y:405,rx:550,ry:165,fill:hot||C.dusk,stroke:hot||C.blueLt,width:5});
      K.marker(c,{x:640,y:394,rx:492,ry:119,fill:hot||H.mix(C.blueLt,C.ink,.38),stroke:hot||C.blueLt,width:3});
    });
    H.part(c,o,'water-band','water',hot=>{
      K.path(c,{points:[[100,370],[300,340],[960,340],[1080,350],[1140,370],
        [1170,395],[1180,420],[1185,434],[1180,448],[1165,480],
        [1140,495],[1110,505],
        [960,500],[300,495],[100,460]],
        closed:true,fill:hot||C.blue,alpha:.38,stroke:null});
      K.path(c,{points:[[100,370],[300,340],[960,340],[1080,350],[1140,370],
        [1170,395],[1180,420],[1185,434]],stroke:hot||C.blueLt,alpha:.55,width:3,smooth:true});
    });
    H.part(c,o,'water-current','flow',hot=>{
      const p=F.seg(t,.6,1.6),q=M.moverPoint([[210,405],[390,405],[450,388],
        [795,388],[855,405],[1060,405]],p,{ease:'linear'});
      [0,1,2].forEach(j=>K.path(c,{points:[[q[0]-j*30-16,q[1]],[q[0]-j*30,q[1]]],stroke:hot||C.blueLt,width:5}));
    });
    const sq=M.moverPoint([[260,235],[395,405],[470,414]],soap,{ease:'linear'});
    H.part(c,o,'soap-drop','soap',hot=>K.marker(c,{x:sq[0],y:sq[1],rx:22+soap*30,
      ry:30-soap*20,fill:hot||C.tealLt}));
    // Outside is the same event at dish scale: two retained tiles, then rings.
    [0,1].forEach(i=>{
      const q=M.moverPoint([[530+i*180,460],[820+i*180,420],[940+i*155,430]],rinse,{ease:'linear'});
      q[0]+=i*M.moverPoint([[0,0],[70,0],[0,0]],rinse,{ease:'linear'})[0];
      H.part(c,o,'rinse-drop-'+(i+1),'grease',hot=>{
        if(t<12.2){
          const angles=Array.from({length:49},(_,j)=>(i?-.5:.5)*Math.PI+j*Math.PI/48);
          const points=angles.map(a=>[620+180*Math.cos(a),460+30*Math.sin(a)]);
          K.path(c,{points,closed:true,fill:hot||OIL,stroke:null});
          K.path(c,{points,stroke:hot||C.amber,width:2});
        }else greasePiece(c,...q,rinse,.5,hot);
      });
      if(t>=12.2)H.part(c,o,'outer-coating-'+(i+1),'molecules',hot=>{
        for(const m of coatingSlots(...q,rinse,.5,50))molecule(c,m.x,m.y,m.angle,m.length,9,hot);
      });
    });
    focus(c,o);
    H.part(c,o,'water-name','label',hot=>H.text(c,'water',210,462,{color:hot||C.text}));
    H.part(c,o,'soap-name','label',hot=>H.text(c,'soap',sq[0],sq[1]-55,{align:'center',color:hot||C.text}));
    H.part(c,o,'grease-name','label',hot=>H.text(c,rinse>0?'clean plate':'grease',rinse>0?610:850,rinse>0?555:478,
      {align:rinse>0?'center':'left',color:hot||C.text}));
  }
  function inside(c,o){
    const t=F.clamp(o.clock,3.2,12.2),lift=F.seg(t,9.2,10.2),firstFlow=F.seg(t,10.2,11.2),second=F.seg(t,11.2,12.2);
    H.part(c,o,'inner-water','water',hot=>K.box(c,{x:60,y:160,w:1160,h:392,radius:0,fill:hot||WATER,stroke:null}));
    H.part(c,o,'inner-plate','plate',hot=>{
      K.box(c,{x:60,y:552,w:1160,h:44,radius:0,fill:hot||C.dusk,stroke:null});
      K.path(c,{points:[[60,552],[1220,552]],stroke:hot||C.blueLt,width:4});
    });
    H.part(c,o,'inner-grease','grease',hot=>{
      const left=[[60,460],[135,454],[210,461],[285,452],[300,452]];
      const middle=[[660,452],[740,457],[820,452]],right=[[1180,452],[1200,457],[1220,451]];
      for(const points of [left,middle,right]){
        K.path(c,{points:[...points,[points.at(-1)[0],552],[points[0][0],552]],closed:true,fill:hot||OIL,stroke:null});
        K.path(c,{points,stroke:hot||C.amber,width:3,smooth:true});
      }
    });
    H.part(c,o,'reference-molecule','molecule',hot=>molecule(c,740,184,2.7,120,20,hot));
    H.part(c,o,'head-name','label',hot=>H.text(c,'head: drawn to water',620,196,{align:'right',color:hot||C.text}));
    H.part(c,o,'tail-name','label',hot=>H.text(c,'tail: drawn to oil',560,255,{align:'right',color:hot||C.text}));
    H.part(c,o,'molecule-leaders','leader',hot=>{
      K.path(c,{points:[[625,184],[719,184]],stroke:hot||C.textDim,width:2});
      K.path(c,{points:[[565,244],[631,235]],stroke:hot||C.textDim,width:2});
    });
    const scrub=M.moverPoint([[340,548],[660,548],[1100,548]],(lift+second)/2,{ease:'linear'});
    H.part(c,o,'rinse-arrow','flow',hot=>K.path(c,{points:[[925,183],[1185,183],
      [1165,168],[1185,183],[1165,198]],stroke:hot||(t>=10.2?C.amber:C.textDim),width:5}));
    for(let i=0;i<2;i++){
      const release=i?F.clamp(second*10):lift,home=[480+i*520,502];
      // Round the second piece at release, then carry its radial coating intact.
      const q=i?[1000+60*second,502-90*release-17*second]:
        (t<10.2?M.moverPoint([home,[480,410]],release,{ease:'linear'}):
          M.moverPoint([[480,410],[540,410]],firstFlow,{ease:'linear'}));
      H.part(c,o,'inner-drop-'+(i+1),'grease',hot=>{
        greasePiece(c,...q,release,1,hot);
      });
      const slots=coatingSlots(...q,release);
      for(let j=0;j<7;j++){
        const m=slots[j],target=[m.x,m.y],traveler=[1,3,5].indexOf(j),n=i*3+traveler;
        const p=traveler<0?1:F.seg(t,3.2+n,4.2+n),initial=traveler<0?target:[home[0]+(j-3)*56,302];
        const point=M.moverPoint([initial,target],p,{ease:'linear'});
        H.part(c,o,'molecule-'+(i*7+j+1),'molecule',hot=>molecule(c,...point,m.angle,m.length,19,hot));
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
