/* Bare review: same frame list as assets/nutrition/showcase.json. */
/* Nutrition asset review ONLY: 15 individually meaningful stills, no film,
   narration or audio. Frame map: assets/nutrition/showcase.json.
   Local t values pin each key moment regardless of the still's frame number.
   Every asset is fully built, with labels; frame 5 is an absorption close-up. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,W=1280,H=720;
  const V={ox:0,oy:0,s:1};
  const frames=[
    ['macronutrients',{mode:'energy',highlight:'fat'}],
    ['macronutrients',{mode:'roles',highlight:'alcohol'}],
    ['nutritionMicronutrients',{group:'vitamins',ids:['a','c','d','b12'],highlight:'d'}],
    ['nutritionMicronutrients',{group:'minerals',ids:['calcium','iron','magnesium','iodine'],highlight:'iron'}],
    ['digestion',{mode:'tract',flow:0.58,highlight:'small'}],
    ['digestion',{mode:'absorption'}],
    ['energyBalance',{mode:'expenditure',highlight:'bmr'}],
    ['energyBalance',{mode:'balance',intake:2200,highlight:'stores'}],
    ['bloodSugar',{mode:'response',progress:1,highlight:'faster'}],
    ['bloodSugar',{mode:'insulin',highlight:'pancreas'}],
    ['fibre',{gel:1,bulk:1,highlight:'soluble'}],
    ['hydration',{mode:'water',highlight:'temperature'}],
    ['hydration',{mode:'electrolytes',highlight:'potassium'}],
    ['nutritionLabel',{mode:'serving',servings:2,highlight:'servings'}],
    ['nutritionLabel',{mode:'dailyValue',highlight:'added'}],
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame){
      const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,frames.length-1);
      F.ground(ctx,W,H,2.4,{motes:{n:36,seed:47},pool:0.35});
      const [name,options]=frames[f];
      EX[name].draw(ctx,V,Object.assign({}, {p:1,t:2.4,labels:true,...options}, { labels: false }));
    },
  };
})();
