/* AI in hiring contact sheet: six fully built stills, one per piece. */
(function(){'use strict';const names=["aihResumeScreening", "aihProxyBias", "aihBiasAudit", "aihEuHighRisk", "aihHumanLoop", "aihCandidateData"];
window.SCENE={explain:true,fps:24,duration:6/24,draw(ctx,t,frame){const i=Math.max(0,Math.min(5,Math.floor(Number.isFinite(frame)?frame:0)));window.FLAT.ground(ctx,1280,720,0);window.EXPLAIN[names[i]].draw(ctx,{ox:0,oy:0,s:1},{p:1,t:0,labels:true});},info(){return {kind:'asset review stills',pieces:names};}};
})();


/* Three additional states: finished result, closed tray, first letter emerging. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:9/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<6)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.aihCoverLetters.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-6],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'aihCoverLetters']};}
  };
})();
