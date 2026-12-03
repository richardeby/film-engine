/* Black holes: review stills, not a film. One fully built state per integer frame.
   No narration, audio, external resources or persistent animation state. */
(function(){'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const assets=[
    ['blackholesFormation',{mode:'collapse',phase:.7}],
    ['blackholesFormation',{mode:'scales'}],
    ['blackholesSpin',{spin:.8}],
    ['blackholesAccretion',{jets:true}],
    ['blackholesLensing',{mode:'paths'}],
    ['blackholesLensing',{mode:'ring'}],
    ['blackholesEHT',{target:'m87'}],
    ['blackholesEHT',{target:'sgrA'}],
    ['blackholesMerger',{phase:.45,t:4.5}],
    ['blackholesMerger',{phase:.86,t:8.6}],
    ['blackholesHawking',{massSolar:10}],
    ['blackholesHawking',{massSolar:1e6}],
    ['blackholesTime',{radiusRs:4/3,t:3}],
    ['blackholesTime',{radiusRs:1.05,t:3}]
  ];
  window.SCENE={explain:true,fps:24,duration:assets.length/24,assets,
    info:()=>({kind:'asset review stills',visualReview:'pending',count:assets.length}),
    draw(ctx,t,frame){const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,assets.length-1),[name,opt]=assets[i];
      F.ground(ctx,1280,720,2,{motes:{n:20,seed:49,alpha:.3}});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2,labels:true},opt));
    }
  };
})();
