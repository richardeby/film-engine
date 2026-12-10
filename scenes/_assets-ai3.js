/* AI3 review contact sheet: six deliberate fully built stills, not a film.
   Matching descriptions: assets/ai3/showcase.json. Pure pinned-time draws. */
(function(){
  'use strict';
  const names=["aiEmbeddings", "aiGradientDescent", "aiBackprop", "aiTemperature", "aiAgents", "aiPromptInjection"];
  window.SCENE={explain:true,fps:24,duration:6/24,
    draw(ctx,t,frame){const i=Math.max(0,Math.min(5,Math.floor(Number.isFinite(frame)?frame:0)));
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN[names[i]].draw(ctx,{ox:0,oy:0,s:1},{p:1,t:4,labels:true});},
    info(){return {kind:'asset review stills',pieces:names};}
  };
})();
