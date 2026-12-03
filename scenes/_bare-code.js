/* Bare review C: same frame list as assets/code/showcase.json. All piece calls force labels:false. */
/* Coding assets: a still-review contact sheet expressed as one asset per frame.
   NOT a film. Render frames 0..23 separately; assets/code/showcase.json is the index.
   Every frame freezes an intentional time and explicit state, independent of order. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const views=[
    ['gitGraph',{state:'conflict',highlight:'F'}],
    ['gitGraph',{state:'merged',highlight:'M'}],
    ['pullRequest',{stage:3,checks:'fail',approved:false}],
    ['pullRequest',{stage:4,checks:'pass',approved:true}],
    ['testingPyramid',{highlight:'unit'}],
    ['testingPyramid',{highlight:'e2e'}],
    ['testRun',{phase:'red',highlight:'empty'}],
    ['testRun',{phase:'green',highlight:'empty'}],
    ['pipeline',{progress:4,build:'pass',tests:'fail',approval:'hold'}],
    ['pipeline',{progress:4,build:'pass',tests:'pass',approval:'pass'}],
    ['codeReview',{state:'comment',highlight:2}],
    ['codeReview',{state:'approved',highlight:2}],
    ['modulesContracts',{highlight:'contract'}],
    ['modulesContracts',{highlight:'cohesion'}],
    ['refactoring',{split:0,highlight:'before'}],
    ['refactoring',{split:1,highlight:1}],
    ['gitBisect',{step:1}],
    ['gitBisect',{step:3,highlight:'F'}],
    ['stackTrace',{selected:0}],
    ['stackTrace',{selected:1}],
    ['debtCurve',{draw:0.55,highlight:'interest'}],
    ['debtCurve',{draw:1,highlight:'interest'}],
    ['dependencies',{risk:'legacy',highlight:'legacy'}],
    ['dependencies',{risk:'api',reason:'Review needed',highlight:'api'}]
  ];
  window.SCENE={explain:true,fps:24,duration:views.length/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(views.length-1,Math.floor(frame))),v=views[i],time=2.35;
      F.ground(ctx,1280,720,time,{motes:{n:35,seed:31}});
      EX[v[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:time,labels:false},v[1]), {labels:false}));
    }
  };
})();
