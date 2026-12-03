/* Bare review: same frame list as assets/comedy/showcase.json. */
/* Comedy review STILLS ONLY; 1 or 2 authored moments per asset, no film/audio.
   Keep assets/comedy/showcase.json in the same order. Fixed sample times make
   forward/reverse review identical. All base builds p=1; state remains explicit. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const pages=[
    ['comedyTheories','Four theories of humour',{highlight:'benign-violation'}],
    ['comedySetupPunchline','Setup: an expected meaning',{reveal:0}],
    ['comedySetupPunchline','Punchline: another meaning',{reveal:1,highlight:'punchline'}],
    ['comedyRuleOfThree','Three: a pattern is expected',{turn:0}],
    ['comedyRuleOfThree','Three: a variation arrives',{turn:1,highlight:'third'}],
    ['comedyTiming','Timing: a pause in an authored example',{pause:.8,cursor:2.4,highlight:'pause'}],
    ['comedyTiming','Timing: the same example without a pause',{pause:0,cursor:2,highlight:'punchline'}],
    ['comedyMisdirection','Misdirection: favour one reading',{reveal:0}],
    ['comedyMisdirection','Misdirection: reveal the alternative',{reveal:1,highlight:'alternative'}],
    ['comedyCallbacks','Callback: the earlier motif',{recall:0}],
    ['comedyCallbacks','Callback: recognition in a new context',{recall:1,highlight:'later'}],
    ['comedySocialLaughter','Laughter in social settings',{}],
    ['comedyBrainHumour','Humour: selected brain findings',{highlight:'appreciation'}]
  ];
  window.SCENE={explain:true,fps:24,duration:pages.length/24,
    comedyFrames:pages.map(([piece,label,options],frame)=>({frame,label,piece,options})),
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:pages.length}),
    draw(ctx,t,frame){
      const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,pages.length-1),[name,,o]=pages[i];
      F.ground(ctx,1280,720,2.7,{motes:{n:24,seed:87},pool:.3});
      EX[name].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2.7,labels:true},o), { labels: false }));
      F.vignette(ctx,1280,720,.2);
    }
  };
})();
