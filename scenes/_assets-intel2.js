/* intel2 review page: one fully built asset/key moment per frame, 0..14.
   NOT a narrated video. Matching frame descriptions: assets/intel2/showcase.json.
   Fixed local animation times make each still informative independently. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const FRAMES=[
    ['intel2Timeline',{highlight:['venona','u2','cuba']}],
    ['cambridgeFive',{highlight:['burgess','maclean'],defections:1}],
    ['cambridgeFive',{highlight:'philby',defections:1}],
    ['venona',{mode:'reused',reveal:0.85,highlight:'pad'}],
    ['venona',{mode:'unique',reveal:1,highlight:'pad'}],
    ['midway',{step:1,highlight:'partial'}],
    ['midway',{step:3,highlight:'confirm'}],
    ['reconnaissance',{mode:'u2',exposure:1,highlight:'camera'}],
    ['reconnaissance',{mode:'corona',returnProgress:1,highlight:'recovery'}],
    ['agentTimeline',{person:'ames',highlight:'arrest'}],
    ['agentTimeline',{person:'hanssen',highlight:'arrest'}],
    ['sigint',{mode:'direction',highlight:'a'}],
    ['sigint',{mode:'traffic',highlight:'d'}],
    ['killChain',{active:2}],
    ['killChain',{active:2,blockedAt:3,highlight:'delivery'}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:FRAMES.length/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(FRAMES.length-1,Math.floor(frame)));
      F.ground(ctx,1280,720,2.4,{motes:{seed:29,n:35}});
      const entry=FRAMES[i];
      EX[entry[0]].draw(ctx,V,Object.assign({p:1,t:2.4,labels:true},entry[1]));
      F.vignette(ctx,1280,720,0.22);
    },
  };
})();
