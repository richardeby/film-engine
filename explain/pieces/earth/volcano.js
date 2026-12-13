/* EXPLAIN.volcano.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'section'|'types'})
   Common states: _helpers.js. Highlights: chamber, conduit, vent, crater,
   layers, shield, stratovolcano, cinderCone. Static plumbing + moving magma
   markers; no explosive-eruption simulation. Idealized sizes and shapes.
   anchor(name,V) returns section anchors; types are qualitative silhouettes. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.earthKit, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const A={chamber:[637,555],conduit:[640,419],vent:[643,293],crater:[615,276],layers:[827,468]};
  function section(ctx,o) {
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'Inside a volcano · idealized cross-section')));
    K.scope(ctx,{...O.region,id:"cone"},() => (H.part(ctx,o,0,4,640,470,()=>{
      H.box(ctx,325,532,630,90,C.tealDk);
      K.scope(ctx,{...O.ref,id:'layers'},() => (H.poly(ctx,[[328,535],[454,428],[553,328],[602,261],[619,278],[632,296],
        [648,296],[662,277],[678,261],[725,328],[829,431],[954,535]],H.color(o,'layers',C.teal))));
      for(let i=0;i<4;i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const d=i*34;
        H.line(ctx,[[389+d*0.7,507],[530+d*0.35,388+d*0.4],[595,311+d],
          [628,340+d],[655,340+d],[687,311+d],[752-d*0.35,388+d*0.4],[891-d*0.7,507]],
          i%2?C.tealDk:C.blueLt,7);
      }); }
    })));
    K.scope(ctx,{...O.region,id:"conduit"},() => (H.part(ctx,o,1,4,640,430,()=>{
      H.line(ctx,[[640,550],[630,490],[643,409],[640,296]],C.ink,28);
      K.scope(ctx,{...O.route,id:'conduit'},() => (H.line(ctx,[[640,550],[630,490],[643,409],[640,296]],H.color(o,'conduit',C.amber),16)));
      K.scope(ctx,{...O.ref,id:'chamber'},() => (H.ellipse(ctx,637,555,80,36,H.color(o,'chamber',C.amber))));
      F.glow(ctx,637,555,100,C.amber,0.19+0.03*Math.sin(o.t*1.7));
      K.scope(ctx,{...O.ref,id:'vent'},() => (H.ellipse(ctx,640,292,14,7,H.color(o,'vent',C.amberCore))));
      K.scope(ctx,{...O.route,id:'crater'},() => (H.line(ctx,[[602,261],[619,278],[632,296],[648,296],[662,277],[678,261]],H.color(o,'crater',C.tealLt),6)));
    })));
    K.scope(ctx,{...O.route,id:'conduit'},() => (H.flow(ctx,o,'conduit',[[637,535],[632,491],[643,410],[640,309]],{quiet:true,color:C.amberCore,energy:true,count:4})));
    K.scope(ctx,{...O.ref,id:'crater'},() => (H.call(ctx,o,'crater','Crater',...A.crater,58,181,{sub:'Bowl at the summit'})));
    K.scope(ctx,{...O.ref,id:'vent'},() => (H.call(ctx,o,'vent','Vent',...A.vent,966,181,{sub:'Surface opening'})));
    K.scope(ctx,{...O.ref,id:'conduit'},() => (H.call(ctx,o,'conduit','Conduit',...A.conduit,58,379)));
    K.scope(ctx,{...O.ref,id:'chamber'},() => (H.call(ctx,o,'chamber','Magma chamber',...A.chamber,58,571)));
    K.scope(ctx,{...O.ref,id:'layers'},() => (H.call(ctx,o,'layers','Layers',...A.layers,946,455,{sub:'Lava + fragments'})));
    K.scope(ctx,O.note,() => (H.note(ctx,o,'Simplified plumbing; magma storage can be a crystal-rich mush.')));
    const M=EX.motion,t=o.clock;
    // Successive transport events lay three lava traces on the existing cone.
    // All plumbing and older layers remain visible throughout each event.
    for(let round=0;round<3;round++){
      const start=1.1+round*4.4;
      const lava=[[640,292],[678,261],[725+round*4,328],[829+round*4,431],[930,515+round*5]];
      M.mover(ctx,t,{start,end:start+2,path:[[637,555],[630,490],[643,409],[640,292]]});
      M.arrival(ctx,F.seg(t,start+2,start+2.4),{x:640,y:292,r:24});
      K.scope(ctx,{...O.ref,id:'layers'},()=>K.path(ctx,{points:lava,
        stroke:H.color(o,'layers',C.amber),width:5,trim:true,p:F.smooth(F.seg(t,start+2.4,start+3.9))}));
      M.mover(ctx,t,{start:start+2.4,end:start+3.9,path:lava});
      M.arrival(ctx,F.seg(t,start+3.9,start+4.3),{x:930,y:515+round*5,r:24});
    }
  }
  function types(ctx,o) {
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'Volcano types · characteristic shapes')));
    const data=[
      {id:'shield',name:'Shield',x:235,h:90,w:350,desc:'Fluid lava flows'},
      {id:'stratovolcano',name:'Stratovolcano',x:640,h:230,w:300,desc:'Lava + fragments'},
      {id:'cinderCone',name:'Cinder cone',x:1045,h:142,w:225,desc:'Loose fragments'}
    ];
    data.forEach((d,i)=>{ return K.scope(ctx,{id:d.id,kind:'row',naming:'legacy'},() => {
      K.scope(ctx,{...O.label,id:d.id},() => (H.content(ctx,o,d.id,d.name,d.x,161,{align:'center'})));
      K.scope(ctx,{...O.region,id:"volcano"},() => (H.part(ctx,o,i,3,d.x,425,()=>{
        H.box(ctx,d.x-180,475,360,26,C.tealDk,8);
        const y=475-d.h;
        const pts=d.id==='shield'?[[d.x-175,475],[d.x-115,437],[d.x-55,409],[d.x-13,y],[d.x,y+9],
          [d.x+13,y],[d.x+55,409],[d.x+115,437],[d.x+175,475]]:
          [[d.x-d.w/2,475],[d.x-25,y],[d.x,y+19],[d.x+25,y],[d.x+d.w/2,475]];
        H.poly(ctx,pts,H.color(o,d.id,i===1?C.blue:C.teal));
        if(i===1)for(let k=0;k<5;k++) { K.scope(ctx,{...O.region,id:"detail-" + k},() => {
          const yy=301+k*31,half=48+k*17;
          H.line(ctx,[[d.x-half,yy+12],[d.x-5,yy],[d.x+half,yy+12]],C.blueLt,4);
        }); }
        if(i===2)for(let k=0;k<22;k++) { K.scope(ctx,{...O.region,id:"ring-" + k},() => {
          const row=Math.floor(k/6),yy=382+row*25,xx=d.x+(k%6-2.5)*(13+row*4);
          H.ellipse(ctx,xx,yy,5,3,C.tealDk);
        }); }
      })));
      K.scope(ctx,{...O.ref,id:d.id+'Shape'},() => (H.call(ctx,o,d.id+'Shape',d.desc,d.x+65,449,d.x-175,560)));
    }); });
    K.scope(ctx,O.note,() => (H.note(ctx,o,'Idealized profiles; heights exaggerated and sizes not comparable.')));
  }
  function draw(ctx,V,o={}) {
    o=K.state({...o,clock:K.number(o.t,{min:0,max:16}),t:0,p:pr(o.p || bd(o.p))});return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    if(o.mode==='types')types(ctx,o);else section(ctx,o);
    });
  }
  K.register('volcano',{draw:draw,anchor:(name,V)=>F.pt(A[name]||[640,430],H.view(V))});
})();
