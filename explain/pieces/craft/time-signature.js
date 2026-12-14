/* EXPLAIN.craftTimeSignature.draw(ctx,V,{p,t,alpha,labels,highlight})
   What 4/4 means, as a zoom: a schematic line of four 4/4 bars with bar 2 lit;
   the camera goes into bar 2 (EXPLAIN.motion.zoom, direct page mode), where the
   beats count 1-2-3-4 twice with beat 1 strongest and beat 3 next, then the
   camera returns to the whole line. A 3/4 row inside shows three beats.
   Not a real piece of music; accents are the usual metric pattern, not a rule.
   Source: craft ledger C028-C034. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const TOP=300,GAP=20,BAR0=180,BW=255;
  const pitch=[[4,3,2,3],[2,1,2,4],[5,4,3,4],[3,2,1,1]]; // staff steps (schematic melody)
  const strength=[1,.25,.6,.25]; // beat 1 strongest, beat 3 next, 2 and 4 weaker
  function note(c,x,y,color,scale=1){
    c.save();c.fillStyle=color;c.beginPath();c.ellipse(x,y,13*scale,9*scale,-.35,0,F.TAU);c.fill();c.restore();
    K.path(c,{points:[[x+12*scale,y-3*scale],[x+12*scale,y-62*scale]],stroke:color,width:3*scale,isolate:true});
  }
  function line(c,o){
    H.part(c,o,'staff','staff',hot=>{
      for(let i=0;i<5;i++)K.path(c,{points:[[80,TOP+i*GAP],[BAR0+4*BW,TOP+i*GAP]],stroke:hot||C.blueLt,width:2,isolate:true});
      for(let b=0;b<=4;b++)K.path(c,{points:[[BAR0+b*BW,TOP],[BAR0+b*BW,TOP+4*GAP]],stroke:hot||C.blueLt,width:b===4?6:3,isolate:true});
    });
    H.part(c,o,'signature','label',hot=>{H.text(c,'4',128,TOP+38,{size:44,weight:700,color:hot||C.text,align:'center'});H.text(c,'4',128,TOP+79,{size:44,weight:700,color:hot||C.text,align:'center'});});
    for(let b=0;b<4;b++)H.part(c,o,'bar-'+(b+1),'bar',hot=>{
      if(b===1)K.box(c,{x:BAR0+BW+6,y:TOP-74,w:BW-12,h:4*GAP+152,radius:14,fill:null,stroke:hot||C.amber,width:3,isolate:true});
      pitch[b].forEach((s,i)=>note(c,BAR0+b*BW+42+i*56,TOP+4*GAP-s*GAP/2-GAP,hot||C.tealLt));
      H.text(c,'1 2 3 4',BAR0+b*BW+BW/2,TOP+136,{align:'center',color:hot||C.textDim});
    },b);
    H.part(c,o,'meaning','label',hot=>{
      H.text(c,'Top 4: four beats in every bar',80,560,{color:hot||C.text});
      H.text(c,'Bottom 4: each beat is a quarter note',80,610,{color:hot||C.text});
    });
  }
  // Bar 2 alone, whole: what the camera carries into the frame.
  function focus(c,o){H.part(c,o,'bar-zoom','bar',hot=>{
    const x0=BAR0+BW;
    for(let i=0;i<5;i++)K.path(c,{points:[[x0,TOP+i*GAP],[x0+BW,TOP+i*GAP]],stroke:hot||C.blueLt,width:2,isolate:true});
    for(const x of [x0,x0+BW])K.path(c,{points:[[x,TOP],[x,TOP+4*GAP]],stroke:hot||C.blueLt,width:3,isolate:true});
    pitch[1].forEach((st,i)=>note(c,x0+42+i*56,TOP+4*GAP-st*GAP/2-GAP,hot||C.tealLt));
    H.text(c,'1 2 3 4',x0+BW/2,TOP+136,{align:'center',color:hot||C.textDim});
  });}
  function inside(c,o,s){
    // One bar, close up. The active beat is the only mover; its light shows its strength.
    const beat=s.phase==='run'?Math.min(7,Math.floor(s.p*8)):-1;
    H.part(c,o,'bar-close','bar',hot=>{
      for(let i=0;i<5;i++)K.path(c,{points:[[120,226+i*34],[1160,226+i*34]],stroke:hot||C.blueLt,width:3,isolate:true});
      for(const x of [120,1160])K.path(c,{points:[[x,226],[x,362]],stroke:hot||C.blueLt,width:5,isolate:true});
      pitch[1].forEach((st,i)=>note(c,250+i*250,362-st*17-34,hot||C.tealLt,1.7));
    });
    for(let i=0;i<4;i++)H.part(c,o,'beat-'+(i+1),'beat',hot=>{
      const on=beat>=0&&beat%4===i,x=262+i*250;
      K.marker(c,{x,y:452,rx:18+34*strength[i],fill:on?H.mix(C.tealDk,C.amber,.35+.65*strength[i]):C.navy,stroke:hot||(on?C.amberCore:C.blue),width:3,isolate:true});
      H.text(c,String(i+1),x,568,{size:48,weight:700,align:'center',color:hot||(on?C.amber:C.text)});
    },i);
    H.part(c,o,'three-four','label',hot=>H.text(c,'3/4 counts three: 1 2 3, 1 strongest',120,618,{color:hot||C.textDim}));
  }
  const labels={read:'A line in 4/4: four bars of four beats',in:'Into bar 2',settle:'Bar 2: count the beats',
    run:'Strong, weak, medium, weak',out:'Back out: every bar repeats it',hold:'Every bar: strong, weak, medium, weak'};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    M.zoom(ctx,o.clock,{direct:true,from:{draw:c=>line(c,o),focus:c=>focus(c,o)},focus:{x:BAR0+BW,y:TOP-74,w:BW,h:4*GAP+152},
      frame:{x:48,y:150,w:1184,h:482},inside:(c,s)=>inside(c,o,s),
      overlay:(c,s)=>{H.title(c,o,'What 4/4 means');H.stage(c,o,labels[s.phase]);}});
  });}
  K.register('craftTimeSignature',{draw});
})();
