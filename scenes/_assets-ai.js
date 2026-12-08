/* AI assets review: 16 independent stills, not a film. Frame labels and options
   are mirrored in assets/ai/showcase.json. Render frames 0..15 for Claude.
   Each piece is fully built. Its teaching clock is pinned independently of the
   review frame time. No narration, audio, network, or external image assets. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const frames=[
    ['aiNetwork',{signal:.45,t:1.35,highlight:1}],
    ['aiNetwork',{signal:1,t:3.2,highlight:[2,0]}],
    ['aiTraining',{mode:'loop',stage:3,iteration:0,t:4.8}],
    ['aiTraining',{mode:'descent',step:5.5,learningRate:.18,t:4.4,highlight:true}],
    ['aiFitting',{mode:'fits',highlight:2,t:2}],
    ['aiFitting',{mode:'loss',epoch:40,highlight:'validation',t:5}],
    ['aiTokens',{mode:'tokens',highlight:2,t:2}],
    ['aiTokens',{mode:'embedding',highlight:0,t:2}],
    ['aiAttention',{mode:'links',highlight:1,t:2}],
    ['aiAttention',{mode:'block',highlight:'residual',t:2}],
    ['aiPrediction',{temperature:.5,sample:.73,t:2}],
    ['aiPrediction',{temperature:1.5,sample:.73,t:2}],
    ['aiDiffusion',{step:4,steps:20,highlight:'current',t:2}],
    ['aiDiffusion',{step:16,steps:20,highlight:'current',t:2}],
    ['aiReinforcement',{mode:'loop',highlight:'agent',t:2}],
    ['aiReinforcement',{mode:'grid',episode:180,compareEpisode:0,progress:1,t:6}],
    ['aiPreference',{t:.6}],
    ['aiPreference',{t:5.8}],
    ['aiPreference',{t:7.5}],
    ['aiPreference',{t:10.8}],
    ['aiDetector',{t:0}],
    ['aiDetector',{t:2.5}],
    ['aiDetector',{t:7.5}],
    ['aiPreference',{t:10.8,parts:{'Reward':{highlight:1}}}],
    ['aiDetector',{t:0,parts:{'Threshold':{highlight:1}}}]
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame){
      const k=Math.max(0,Math.min(frames.length-1,Math.floor(frame))),entry=frames[k];
      F.ground(ctx,1280,720,t,{motes:{n:40,seed:81}});
      EX[entry[0]].draw(ctx,V,Object.assign({p:1,labels:true},entry[1]));
      F.vignette(ctx,1280,720,.20);
    },
    info(){return {kind:'asset review',frames:frames.length,visualReview:'pending'};}
  };
})();
