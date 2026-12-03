/* Bare review C: same frame list as assets/gamedesign/showcase.json. All piece calls force labels:false. */
/* Game-design assets: 18 independent stills, not a film. Each requested frame
   uses an explicit frozen time/state. See assets/gamedesign/showcase.json. */
(function(){'use strict';const F=window.FLAT,E=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const cases=[
    ['gamedesignCoreLoop',{highlight:'feedback'}],
    ['gamedesignMDA',{perspective:'designer',highlight:'mechanics'}],
    ['gamedesignMDA',{perspective:'player',highlight:'aesthetics'}],
    ['gamedesignFeedbackLoops',{mode:'positive',highlight:'upgrades'}],
    ['gamedesignFeedbackLoops',{mode:'negative',highlight:'boost'}],
    ['gamedesignDifficultyFlow',{mode:'curve',cursor:.62}],
    ['gamedesignDifficultyFlow',{mode:'flow',cursor:.32}],
    ['gamedesignPlayerMotivations',{highlight:'explorers'}],
    ['gamedesignLevelDesign',{unlocked:false,cursor:.74,highlight:'gate'}],
    ['gamedesignLevelDesign',{unlocked:true,cursor:.84,highlight:'landmark'}],
    ['gamedesignRewardSchedules',{mode:'ratio',cursor:.45}],
    ['gamedesignRewardSchedules',{mode:'interval',cursor:.8}],
    ['gamedesignBalanceMatrix',{highlight:'heavy'}],
    ['gamedesignBalanceMatrix',{costs:[2,7,3],highlight:'heavy'}],
    ['gamedesignEconomy',{step:1,highlight:'faucet'}],
    ['gamedesignEconomy',{step:2,highlight:'sink'}],
    ['gamedesignOnboarding',{minute:1.5,highlight:'try'}],
    ['gamedesignOnboarding',{minute:4.5,highlight:'choice'}]
  ];
  window.SCENE={explain:true,fps:24,duration:cases.length/24,
    reviewCases:cases,info:()=>({kind:'asset review stills',visualReview:'pending'}),
    draw(ctx,t,frame){const i=Math.max(0,Math.min(cases.length-1,Number.isFinite(frame)?Math.floor(frame):0)),entry=cases[i];
      F.ground(ctx,1280,720,2.4,{motes:{n:24,seed:71},pool:.35});
      E[entry[0]].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2.4,labels:false},entry[1]), {labels:false}));
    }};
})();
