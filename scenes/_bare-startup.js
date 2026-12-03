/* Bare review: same frame list as assets/startup/showcase.json. */
/* Startup review page: 18 independent stills, NOT a narrated film.
   Fixed time; one complete piece/key state per frame. No audio or I/O.
   Mirror frame labels in assets/startup/showcase.json. */
(function(){'use strict';
  const F=window.FLAT,E=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const shots=[
    ['startupProblemSolution',{evidence:'hypothesis'}],
    ['startupProblemSolution',{evidence:'supported',highlight:'evidence'}],
    ['startupLeanLoop',{active:'measure'}],
    ['startupMVP',{state:'test'}],
    ['startupMVP',{state:'learn',highlight:'evidence'}],
    ['startupCanvas',{}],
    ['startupCanvas',{highlight:['value','customers']}],
    ['startupUnitEconomics',{}],
    ['startupUnitEconomics',{grossMargin:0,highlight:'payback'}],
    ['startupRunway',{month:0}],
    ['startupRunway',{month:6,highlight:'current'}],
    ['startupFunding',{stage:1}],
    ['startupFunding',{stage:2,highlight:'ownership'}],
    ['startupPivots',{kind:'customer',decision:'pivot'}],
    ['startupPivots',{kind:'product',decision:'persevere'}],
    ['startupSurvival',{view:'cohort'}],
    ['startupSurvival',{view:'scope',highlight:'survivors'}],
    ['startupPMFSignals',{focus:'retention'}]
  ];
  window.SCENE={explain:true,fps:24,duration:shots.length/24,shots,
    info:()=>({review:'pending render',frames:shots.length,audio:'none'}),
    draw(ctx,t,frame){const i=Math.max(0,Math.min(shots.length-1,Math.floor(Number.isFinite(frame)?frame:0))),shot=shots[i];
      F.ground(ctx,1280,720,2.4,{motes:{n:28,seed:63,alpha:.4},pool:.3});
      E[shot[0]].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2.4,labels:true},shot[1]), { labels: false }));
    }
  };
})();
