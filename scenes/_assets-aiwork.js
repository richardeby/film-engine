/* AI and work contact sheet: finished, opening, then middle pictures. */
(function(){'use strict';
  const names=['aiwInterview','aiwJobExposure'],ps=[1,0,.5],n=names.length;
  const extra='aiwForwardDeployed',total=3*n+12;
  window.SCENE={explain:true,fps:24,duration:total/24,
    draw(ctx,t,frame){const f=Math.max(0,Math.min(total-1,Math.floor(Number.isFinite(frame)?frame:0)));
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN[f<3*n?names[f%n]:f<3*n+3?extra:f<3*n+6?'aiwGoodhart':f<3*n+9?'aiwAutomationBias':'aiwProductivity'].draw(ctx,{ox:0,oy:0,s:1},{p:ps[f<3*n?Math.floor(f/n):(f-3*n)%3],t:0,labels:true});},
    info(){return {kind:'asset stills',pieces:[...names,extra,'aiwGoodhart','aiwAutomationBias','aiwProductivity']};}};
})();


/* Append three cognitive-offloading pictures: large shared-baseline bars and sheet tokens; retain frames 0-17. */
(function(){'use strict';
  const previous=window.SCENE,ps=[1,0,.5];
  window.SCENE={...previous,duration:21/24,
    draw(ctx,t,frame){const f=Math.max(0,Math.min(20,Math.floor(Number.isFinite(frame)?frame:0)));
      if(f<18)return previous.draw(ctx,t,f);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.aiwCognitiveOffloading.draw(ctx,{ox:0,oy:0,s:1},{p:ps[f-18],t:0,labels:true});},
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'aiwCognitiveOffloading']};}};
})();


/* Append three jagged-frontier pictures; retain frames 0-20. */
(function(){'use strict';
  const previous=window.SCENE,ps=[1,0,.5];
  window.SCENE={...previous,duration:24/24,
    draw(ctx,t,frame){const f=Math.max(0,Math.min(23,Math.floor(Number.isFinite(frame)?frame:0)));
      if(f<21)return previous.draw(ctx,t,f);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.aiwJaggedFrontier.draw(ctx,{ox:0,oy:0,s:1},{p:ps[f-21],t:0,labels:true});},
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'aiwJaggedFrontier']};}};
})();


/* Append three idea-spread pictures; retain frames 0-23. */
(function(){'use strict';
  const previous=window.SCENE,ps=[1,0,.5];
  window.SCENE={...previous,duration:27/24,
    draw(ctx,t,frame){const f=Math.max(0,Math.min(26,Math.floor(Number.isFinite(frame)?frame:0)));
      if(f<24)return previous.draw(ctx,t,f);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.aiwIdeaSpread.draw(ctx,{ox:0,oy:0,s:1},{p:ps[f-24],t:0,labels:true});},
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'aiwIdeaSpread']};}};
})();


/* Three aiwHumanAi states: finished, opening and middle; earlier frames unchanged. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:30/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(29,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<27)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.aiwHumanAi.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-27],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'aiwHumanAi']};}
  };
})();


/* Three aiwPredictiveText states, retaining frames 0-29. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:33/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(32,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<30)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.aiwPredictiveText.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-30],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'aiwPredictiveText']};}
  };
})();
