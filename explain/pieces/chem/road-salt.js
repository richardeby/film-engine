/* A thin liquid film connects road salt to a retreating ice edge.
   Shared page zoom and retained molecular paths; schematic rates, S001-S018. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:614,y:339,w:102,h:102};
  const stages=[[0,'Salt on an icy road'],[1.4,'Inside the thin water film'],
    [2.2,'At 0 °C: one leaves, one joins'],[4.8,'Salt splits into Na+ and Cl− ions'],
    [6.2,'Fewer molecules join: leaving wins'],[10,'Back out'],
    [10.8,'The ice loosens into slush'],[12.4,"Salt lowers the film’s freezing point"]];
  const patch=[[160,322],[280,274],[1015,278],[1120,345],[1080,480],[245,510],[148,450]];
  const slush=[[230,350],[326,305],[972,310],[1060,365],[1012,455],[306,478],[216,433]];
  function water(c,x,y,tone){
    K.path(c,{points:[[x-16,y-18],[x,y],[x+16,y-18]],stroke:tone||C.blueLt,width:6});
    K.marker(c,{x,y,rx:18,fill:tone||C.blueLt});
    [-1,1].forEach(side=>K.marker(c,{x:x+side*19,y:y-20,rx:8,fill:tone||C.text}));
  }
  function focus(c,o){H.part(c,o,'film','film',hot=>{
    K.marker(c,{x:665,y:390,rx:49,fill:C.navy,stroke:hot||C.amber,width:3});
    K.path(c,{points:[[630,400],[652,378],[674,392],[697,373]],stroke:hot||C.blueLt,width:3});
  });}
  function outer(c,o){
    const wet=F.smooth(F.seg(o.clock,10.8,12.4));
    H.part(c,o,'road','road',hot=>K.box(c,{x:64,y:230,w:1152,h:330,radius:10,fill:hot||C.navy,stroke:C.dusk,width:3}));
    H.part(c,o,'ice-patch','ice',hot=>M.morph(c,patch,slush,wet,{ease:'linear',fillA:hot||C.blueLt,fillB:hot||H.mix(C.navy,C.textDim,.45)}));
    H.part(c,o,'salt-grains','salt',hot=>{
      [[400,348],[610,386],[872,320],[1000,420]].forEach(([x,y])=>K.path(c,{
        points:[[x-20,y-8],[x+2,y-20],[x+20,y-4],[x+8,y+20],[x-17,y+12]],closed:true,
        fill:hot||C.text,stroke:C.textDim,width:2}));
    });
    focus(c,o);
    H.part(c,o,'outer-leaders','leader',hot=>{
      K.path(c,{points:[[180,224],[230,294]],stroke:hot||C.textDim,width:2});
      K.path(c,{points:[[1040,224],[1040,252],[882,300]],stroke:hot||C.textDim,width:2});
      K.path(c,{points:[[665,224],[665,338]],stroke:hot||C.amber,width:2});
      K.path(c,{points:[[150,583],[150,548]],stroke:hot||C.textDim,width:2});
    });
    H.part(c,o,'patch-name','label',hot=>H.text(c,wet===1?'slush':'ice',140,208,{color:hot||C.text}));
    H.part(c,o,'salt-name','label',hot=>H.text(c,'rock salt',1040,208,{align:'center',color:hot||C.text}));
    H.part(c,o,'film-name','label',hot=>H.text(c,'thin water film',665,208,{align:'center',color:hot||C.text}));
    H.part(c,o,'road-name','label',hot=>H.text(c,'road',96,616,{color:hot||C.textDim}));
  }
  function inside(c,o){
    const t=F.clamp(o.clock,2.2,9.8),retreat=F.smooth(F.seg(t,8.8,9.8)),edge=535-100*retreat;
    H.part(c,o,'ice-body','ice',hot=>K.box(c,{x:116,y:270,w:edge-116,h:304,radius:0,fill:hot||C.indigo}));
    H.part(c,o,'lattice','molecules',hot=>{
      [185,285,385].forEach(x=>[330,435,540].forEach(y=>water(c,x,y,hot)));
    });
    H.part(c,o,'liquid-molecules','molecules',hot=>{
      [[800,285],[850,570],[1150,390],[1140,590]].forEach(([x,y])=>water(c,x,y,hot));
    });
    // These are retained molecules, including their resting start/end positions.
    H.part(c,o,'first-leaving','molecule',hot=>{
      const q=M.moverPoint([[485,330],[710,330]],F.seg(t,2.2,3.3),{ease:'inOut'});
      water(c,...q,hot);
    });
    H.part(c,o,'joining-then-leaving','molecule',hot=>{
      const q=t<6.2?M.moverPoint([[780,435],[485,435]],F.seg(t,3.5,4.6),{ease:'inOut'}):
        M.moverPoint([[485,435],[710,435]],F.seg(t,6.2,7.3),{ease:'inOut'});
      water(c,...q,hot);
    });
    H.part(c,o,'last-leaving','molecule',hot=>{
      const q=M.moverPoint([[485,540],[710,540]],F.seg(t,7.6,8.7),{ease:'inOut'});
      water(c,...q,hot);
    });
    [['sodium','Na+',33,[[900,350],[780,435]]],['chloride','Cl−',66,[[1000,350],[1050,520]]]].forEach(([id,name,r,path])=>{
      const q=M.moverPoint(path,F.seg(t,4.8,6),{ease:'inOut'});
      H.part(c,o,id,'ion',hot=>{
        K.marker(c,{x:q[0],y:q[1],rx:r,fill:hot||C.tealDk,stroke:C.tealLt,width:2});
        H.text(c,name,q[0],q[1]+12,{align:'center',color:hot||C.text});
      });
    });
    H.part(c,o,'ice-edge','edge',hot=>K.path(c,{points:[[edge,270],[edge,574]],stroke:hot||C.amber,width:3}));
    H.part(c,o,'ice-name','label',hot=>H.text(c,'ice',148,220,{color:hot||C.text}));
    H.part(c,o,'water-name','label',hot=>H.text(c,'liquid water',610,220,{color:hot||C.text}));
    H.part(c,o,'edge-name','label',hot=>H.text(c,'ice edge',410,620,{color:hot||C.textDim}));
    // The numbers tick only after a molecule arrives, in the pauses between moves.
    const leave=Number(t>=3.3)+Number(t>=7.3)+Number(t>=8.7);
    const leaveTick=(t>=3.3&&t<3.5)||(t>=7.3&&t<7.6)||(t>=8.7&&t<8.8);
    const joinTick=t>=4.6&&t<4.8;
    H.part(c,o,'leave-count','label',hot=>{
      H.text(c,'leave',976,200,{color:hot||C.text});
      H.text(c,String(leave),1194,208,{size:60,align:'right',color:hot||(leaveTick?C.amber:C.text)});
    });
    H.part(c,o,'join-count','label',hot=>{
      H.text(c,'join',976,262,{color:hot||C.text});
      H.text(c,String(Number(t>=4.6)),1194,270,{size:60,align:'right',color:hot||(joinTick?C.amber:C.text)});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[1.4,2,2.2,9.8,10,10.6],
      from:{draw:c=>outer(c,o),focus:c=>focus(c,o)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:486},inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'Why salt melts ice');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        H.note(c,o,'Schematic. Rock salt slows below about 15 °F (−9 °C).');
      }});
  });}
  K.register('chemRoadSalt',{draw},{prefix:'chem'});
})();
