/* Bare review: same frame list as assets/worlds/showcase.json. */
/* Worlds review stills ONLY, one fully built asset/key state per frame.
   No narrated film, audio, fetch, external data or frame history.
   assets/worlds/showcase.json uses this exact order; browser review pending. */
(function(){'use strict';const F=window.FLAT,E=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const frames=[
    ['worldsContinent',{seed:731},'Seed 731: invented continent and downhill rivers'],
    ['worldsContinent',{seed:2049,highlight:'mountains'},'Seed 2049: alternate invented coastline'],
    ['worldsClimate',{wind:'eastward'},'Eastward moist wind: wet west, dry leeward east'],
    ['worldsClimate',{wind:'westward'},'Reversed imposed wind: wet and dry sides swap'],
    ['worldsCultures',{},'Two fictional groups: values, rituals and taboos'],
    ['worldsCultures',{parts:{'wellkeepers/ritual':{highlight:1}}},'A ritual highlighted inside its culture'],
    ['worldsEconomies',{},'Open pass: grain east and tools west'],
    ['worldsEconomies',{blocked:true},'Blocked pass: coastal detour activated'],
    ['worldsPolitics',{},'Council, guild and watch: different kinds of power'],
    ['worldsPolitics',{dispute:true,highlight:'bargain'},'A toll dispute within the same institutions'],
    ['worldsHistory',{cursor:28/120,highlight:'charter'},'Invented chronology: the pass charter at year 28'],
    ['worldsHistory',{cursor:73/120,highlight:'closure'},'Invented chronology: the pass closes at year 73'],
    ['worldsSystems',{mode:'magic'},'Lantern magic: rule, cost, limit and allowed attempt'],
    ['worldsSystems',{mode:'technology',attempt:'limit',highlight:'limit'},'Signal towers: fog blocks an optical link'],
    ['worldsLanguages',{mode:'sound'},'Concept only: a toy mark for a sound unit'],
    ['worldsLanguages',{mode:'meaning'},'Concept only: a toy mark for a meaning'],
    ['worldsConsistency',{focus:'trade'},'Consistency web: closure changes trade routes'],
    ['worldsConsistency',{focus:'messages',conflict:true},'Consistency web: identify and repair a contradiction']
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    reviewFrames:frames.map((r,frame)=>({frame,label:r[2]})),
    info:()=>({kind:'asset review stills',visualReview:'pending'}),
    draw(ctx,t,frame){const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),[name,options]=frames[i];
      F.ground(ctx,1280,720,2.4,{motes:{n:24,seed:731,alpha:.4}});
      E[name].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2.4,labels:true},options), { labels: false }));
    }
  };
})();
