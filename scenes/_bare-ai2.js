/* Bare review C: same frame list as assets/ai2/showcase.json. All piece calls force labels:false. */
/* AI2 review contact sheet, one deliberate still per frame, 0..15.
   Not a film. Every piece is fully built; t is pinned to a useful moment.
   assets/ai2/showcase.json is the matching external stills list.
   No narration, media, network, state updates or film data required. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN;
  const frames=[
    ['aiHistory',{era:'early',highlight:'winters'},'Dartmouth, expert systems and the AI winters'],
    ['aiHistory',{era:'modern',highlight:'transformer'},'AlexNet, the transformer and selected LLM scaling examples'],
    ['convolution',{mode:'scan',step:4,highlight:'filter'},'A 3 by 3 filter produces the center feature-map value'],
    ['convolution',{mode:'hierarchy',highlight:'shapes'},'Illustrative edges, shapes and object cues'],
    ['sequenceModels',{mode:'training',step:2,highlight:'transformer'},'Recurrent dependencies versus parallel causal training positions'],
    ['sequenceModels',{mode:'generation',step:2,highlight:'rnn'},'Both models generate from a prefix; future tokens are unavailable'],
    ['llmTraining',{mode:'overview',stage:1},'Pre-training, supervised fine-tuning and RLHF'],
    ['llmTraining',{mode:'rlhf',stage:3},'Human preferences train a reward model; scores guide policy updates'],
    ['rag',{stage:0,highlight:'retrieve'},'Query retrieves a fictional opening-hours passage'],
    ['rag',{stage:1,highlight:'answer'},'Retrieved context supports a fictional answer marked with source A'],
    ['contextTokens',{mode:'tokens',highlight:2},'Illustrative token splits reconstruct Rainbows glow.'],
    ['contextTokens',{mode:'window',capacity:8,inputCount:6,outputCount:2,highlight:'output'},'Six input and two output tokens fill an eight-token toy context'],
    ['aiEvaluation',{mode:'clean',highlight:'human'},'Toy held-out score and a separate human-review rubric'],
    ['aiEvaluation',{mode:'contaminated',highlight:'training'},'Test leakage puts a benchmark score at risk'],
    ['aiSafety',{mode:'overview',highlight:'interpretability'},'Alignment, robustness and interpretability as distinct lenses'],
    ['aiSafety',{mode:'robustness',perturb:1},'An illustrative changed-input failure, with supplied class labels'],
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const k=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0)));
      const item=frames[k],time=2.35;
      F.ground(ctx,1280,720,time,{motes:{n:40,seed:211,alpha:.6}});
      EX[item[0]].draw(ctx,F.view(640,360,1),Object.assign({}, Object.assign({p:1,t:time,labels:false},item[1]), {labels:false}));
    },
    info() { return {kind:'asset review stills',frames:frames.map((f,i)=>({frame:i,label:f[2]}))}; },
  };
})();
