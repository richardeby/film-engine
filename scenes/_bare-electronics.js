/* Bare review C: same frame list as assets/electronics/showcase.json. All piece calls force labels:false. */
/* Electronics review ONLY: 24 independent stills, not a film. Fixed states/times.
   Labels mirrored in assets/electronics/showcase.json. No audio, fetch or history. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT;
  const cards=[
    ['electronicsSafety',{}],['electronicsSafety',{focus:'stop'}],
    ['electronicsOhmsLaw',{}],['electronicsOhmsLaw',{voltage:9,resistance:1000}],
    ['electronicsResistorCode',{}],['electronicsResistorCode',{digits:[2,2],multiplier:1}],
    ['electronicsCapacitors',{}],['electronicsCapacitors',{kind:'ceramic',charge:1}],
    ['electronicsDiode',{bias:'forward'}],['electronicsDiode',{bias:'reverse'}],
    ['electronicsLED',{}],['electronicsLED',{supply:3.3,forwardVoltage:2,targetMA:5,resistance:270}],
    ['electronicsTransistorSwitch',{on:false}],['electronicsTransistorSwitch',{on:true}],
    ['electronicsBreadboard',{selected:'a3'}],['electronicsBreadboard',{selected:'plus2',railSplit:true}],
    ['electronicsSymbols',{page:'passive'}],['electronicsSymbols',{page:'semiconductors'}],
    ['electronicsMultimeter',{mode:'voltage'}],['electronicsMultimeter',{mode:'current'}],
    ['electronicsSoldering',{step:2,phase:1}],['electronicsSoldering',{mode:'joints'}],
    ['electronicsDebugging',{step:0,result:'check'}],['electronicsDebugging',{step:1,result:'fail'}]
  ];
  window.SCENE={explain:true,fps:24,duration:cards.length/24,cards,
    info:()=>({kind:'review stills',visualReview:'pending'}),
    draw(ctx,t,frame){const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,cards.length-1),[name,o]=cards[i];
      F.ground(ctx,1280,720,1.25,{motes:{n:18,seed:53}});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,t:1.25,labels:false,...o}, {labels:false}));
    }
  };
})();
