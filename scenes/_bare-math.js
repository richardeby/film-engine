/* Bare review C: same frame list as assets/math/showcase.json. All piece calls force labels:false. */
/* Mathematics asset review: 27 stills, one or two per reusable asset.
   No narration, timeline or film. Frame descriptions: assets/math/showcase.json.
   Use exact frame numbers 0..26. Each slot fixes its own educational state. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.math,V={ox:0,oy:0,s:1};
  const piece=(name,options)=>ctx=>EX[name].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2.25,labels:false},options), {labels:false}));
  function gallery(ctx){
    const s={p:1,t:2.25,labels:false};undefined /* Scene annotation omitted in bare review. */;
    const cells=[
      {kind:'linear',label:'Linear: y = x + 1',x:135,y:195,w:240,h:145,xmin:-2,xmax:2,ymin:-2,ymax:4,xticks:[-2,0,2],yticks:[0,4],lx:60,ly:165},
      {kind:'quadratic',label:'Quadratic: y = x²',x:540,y:195,w:240,h:145,xmin:-2,xmax:2,ymin:0,ymax:4,xticks:[-2,0,2],yticks:[0,4],lx:460,ly:165},
      {kind:'exponential',label:'Exponential: y = 2ˣ',x:945,y:195,w:240,h:145,xmin:0,xmax:3,ymin:0,ymax:8,xticks:[0,3],yticks:[0,8],lx:860,ly:165},
      {kind:'logarithmic',label:'Logarithmic: y = ln x',x:220,y:480,w:310,h:110,xmin:0,xmax:4,ymin:-2,ymax:2,xticks:[0,2,4],yticks:[-2,2],lx:140,ly:435},
      {kind:'sine',label:'Sine: y = sin x',x:830,y:480,w:310,h:110,xmin:-Math.PI,xmax:Math.PI,ymin:-1.2,ymax:1.2,xticks:[-3,0,3],yticks:[-1,1],lx:750,ly:435},
    ];
    cells.forEach(c=>{undefined /* Scene annotation omitted in bare review. */;EX.functionGraph.draw(ctx,V,Object.assign({}, {p:1,t:2.25,kind:c.kind,plot:c,xticks:c.xticks,yticks:c.yticks,title:false}, {labels:false}));});
    undefined /* Scene annotation omitted in bare review. */;
  }
  function slopeArea(ctx){
    EX.functionGraph.draw(ctx,V,Object.assign({}, {p:1,t:2.25,kind:'linear',trace:false,slope:true,at:1,area:[0,2],plot:{x:135,y:215,w:700,h:335,xmin:0,xmax:4,ymin:0,ymax:5},xticks:[0,1,2,3,4],yticks:[0,1,2,3,4,5]}, {labels:false}));
    undefined /* Scene annotation omitted in bare review. */;
    undefined /* Scene annotation omitted in bare review. */;
  }
  const frames=[
    piece('numberSets',{highlight:'irrational'}),
    piece('numberLine',{highlight:2}),
    gallery,slopeArea,
    piece('growthComparison',{cursor:8,highlight:'exponential'}),
    piece('riceBoard',{square:8}),piece('riceBoard',{square:64}),
    piece('mathCompoundInterest',{cursor:5,highlight:'compound'}),
    piece('pythagoras',{u:0}),piece('pythagoras',{u:1,highlight:'squares'}),
    piece('triangleAngles',{u:0}),piece('triangleAngles',{u:1}),
    piece('circlePi',{u:1}),piece('diceSums',{highlight:7}),
    piece('coinTree',{highlight:'HH'}),
    piece('coinFlips',{trials:32,cursor:32}),piece('coinFlips',{trials:1000,cursor:1000}),
    piece('normalDistribution',{highlight:1}),piece('normalDistribution',{highlight:3}),
    piece('skewDistribution',{direction:'right'}),piece('skewDistribution',{direction:'left'}),
    piece('derivative',{h:1.6}),piece('derivative',{h:0}),
    piece('integral',{n:4,method:'left'}),piece('integral',{n:64,method:'left'}),
    piece('fractionModels',{}),piece('fractionModels',{mode:'ratio',ratio:[2,3]}),
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame){
      // Fixed time makes each review slot stable even when requested directly.
      F.ground(ctx,1280,720,2.25,{motes:{n:35,seed:41,alpha:0.6}});
      const i=H.integer(frame,0,0,frames.length-1);frames[i](ctx);
      F.vignette(ctx,1280,720,0.22);
    }
  };
})();
