/* Hiring contact sheet: eleven fully built stills, one per piece. */
(function(){'use strict';const names=["hiringStructured","hiringQuestionTypes","hiringStar","hiringHalo","hiringSimilarToMe","hiringScorecard","hiringAts","hiringSourcing","hiringPipeline","hiringTimeToHire","hiringAdverseImpact"],times=[0,0,6,7,6,5,9,6,0,8,0];
window.SCENE={explain:true,fps:24,duration:14/24,draw(ctx,t,frame){const i=Math.max(0,Math.min(13,Math.floor(Number.isFinite(frame)?frame:0)));window.FLAT.ground(ctx,1280,720,0);window.EXPLAIN[i<11?names[i]:'hiringCandidateFraud'].draw(ctx,{ox:0,oy:0,s:1},{p:i<11?1:[1,0,.5][i-11],t:i<11?times[i]:0,labels:true});},info(){return {kind:'asset review stills',pieces:[...names,'hiringCandidateFraud']};}};
})();

/* Three additional states of the paper-to-interview mechanism. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:17/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(16,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<14)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringConfirmationBias.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-14],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringConfirmationBias']};}
  };
})();

/* Three additional states of the salary anchoring transformation. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:20/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(19,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<17)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringAnchoring.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-17],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringAnchoring']};}
  };
})();

/* Three cost-per-hire states: equal blocks, empty piles and a full-width named total stack. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:23/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(22,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<20)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringCostPerHire.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-20],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringCostPerHire']};}
  };
})();


/* Three hidden-score puzzle states: finished, opening and sixth interview. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:26/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(25,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<23)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringSecretaryProblem.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-23],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringSecretaryProblem']};}
  };
})();


/* Three inside/outside hiring states: finished, opening and rating convergence. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:29/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(28,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<26)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringInsideOutside.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-26],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringInsideOutside']};}
  };
})();


/* Three hiringHardParts states: finished, opening and middle; earlier frames unchanged. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:32/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(31,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<29)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringHardParts.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-29],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringHardParts']};}
  };
})();

/* Three hiringVideoQuality states, finished, opening and middle. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:35/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(34,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<32)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.hiringVideoQuality.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-32],t:0,labels:true});
    },
    info(){return {...previous.info(),pieces:[...previous.info().pieces,'hiringVideoQuality']};}
  };
})();
