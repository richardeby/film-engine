/* Bare review: same frame list as assets/body/showcase.json. */
/* Body-language review: 18 independent stills, two per asset; NOT a film.
   All built, labels on, explicit example times. assets/body/showcase.json
   supplies frame labels. No audio, fetch, random state or animation history. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const frames=[
    ['bodyLieCues',{mode:'accuracy',highlight:'accuracy/bar'}],
    ['bodyLieCues',{mode:'cues'}],
    ['bodyBaseline',{mode:'change',change:1}],
    ['bodyBaseline',{mode:'clusters',highlight:'context'}],
    ['bodyExpressions',{mode:'prototypes'}],
    ['bodyExpressions',{mode:'debate'}],
    ['bodyPosture',{mode:'compare'}],
    ['bodyPosture',{mode:'single',openness:.35,highlight:'posture/arm-left'}],
    ['bodyProxemics',{}],
    ['bodyProxemics',{highlight:'personal'}],
    ['bodyGaze',{turn:'a',t:1,look:0}],
    ['bodyGaze',{turn:'b',t:4,look:1}],
    ['bodyGestures',{gesture:'ring'}],
    ['bodyGestures',{gesture:'v'}],
    ['bodyMirroring',{matched:true,t:1.4}],
    ['bodyMirroring',{matched:false,t:1.4}],
    ['bodyReplication',{mode:'hormones',highlight:'replication/result'}],
    ['bodyReplication',{mode:'outcomes'}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,bodyFrames:frames,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.length}),
    draw(ctx,t,frame) {
      const k=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,frames.length-1)),item=frames[k];
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:37},pool:.25});
      EX[item[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:1.75,labels:true},item[1]), { labels: false }));
    }
  };
})();
