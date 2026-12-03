/* Bare review: people. Frame list: assets/people/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"peopleCast":{"draw":4},"peopleHelpers":{"person":4,"face":4},"peoplePoses":{"draw":4},"peopleExpressions":{"draw":4},"peopleRoles":{"draw":4},"peopleCrowd":{"draw":3},"peopleHistorical":{"draw":4},"narrator2":{"draw":4},"peopleInteractions":{"draw":4}},cache=new Map(),contexts=new WeakMap();
  const paints=new Set(['fillText','strokeText','fill','stroke','fillRect','strokeRect','drawImage','putImageData']);
  let pieceDepth=0,groundDepth=0;
  function sceneContext(ctx){
    if(!contexts.has(ctx))contexts.set(ctx,new Proxy(ctx,{
      get(target,key){const value=Reflect.get(target,key,target);if(typeof value!=='function')return value;
        return function(...args){if(paints.has(key)&&!pieceDepth&&!groundDepth)return;return Reflect.apply(value,target,args);};},
      set(target,key,value){return Reflect.set(target,key,value,target);}
    }));
    return contexts.get(ctx);
  }
  const bare=new Proxy(realWindow.EXPLAIN,{get(target,name){
    if(!Object.prototype.hasOwnProperty.call(slots,name))return target[name];
    if(!cache.has(name))cache.set(name,new Proxy(target[name],{get(api,method){
      if(!Object.prototype.hasOwnProperty.call(slots[name],method))return api[method];
      return function(...args){const i=slots[name][method];args[i]=Object.assign({},args[i],{labels:false});pieceDepth++;try{return Reflect.apply(api[method],api,args);}finally{pieceDepth--;}};
    }}));return cache.get(name);
  }});
  const flat=new Proxy(realWindow.FLAT,{get(target,key){if(key!=='ground')return target[key];
    return function(...args){groundDepth++;try{return Reflect.apply(target.ground,target,args);}finally{groundDepth--;}};
  }});
  const sceneWindow=new Proxy(realWindow,{get(target,key){return key==='EXPLAIN'?bare:key==='FLAT'?flat:target[key];},set(target,key,value){target[key]=value;return true;}});
  (function(window,EXPLAIN,FLAT){
/* People pack review sheet: 16 independent stills, one or two per asset.
   Not a film. Explicit 1280x720 layout; all teaching labels >=36 px.
   Frame catalogue: assets/people/showcase.json. No network/audio required. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers,C=F.C;
  const titles=['Cast / 01','Cast / 02','Poses / everyday','Poses / acting','Expressions / 01','Expressions / 02',
    'Roles / 01','Roles / 02','Crowd / whole figures','Crowd / selected indices','Period dress / early','Period dress / later',
    'Second narrator / closed mouth','Second narrator / open mouth','Interactions / exchange','Interactions / shared work'];
  const subtitles=['Original people; front, three-quarter, side','Same character identities across all three views',
    'Symbolic gestures; walking is a stationary cycle','Acting conventions, not diagnoses of emotion',
    'Drawing conventions; people express feelings differently','The same face controls also work on full bodies',
    'Generic costume cues; any character can take any role','Illustrative clothing and props, not technical equipment',
    'Illustrative data only; no real population claim','Whole icons; coral marks the selected figures',
    'Selected clothing traditions; simplified, not universal','Generic civilians; no historical person is depicted',
    'Full body, articulated hands, envelope-driven mouth','Same guide and pose; the envelope opens the mouth',
    'One object changes hands; disagreement is nonviolent','Shared tools and a symbolic teaching diagram'];
  function title(ctx,frame) {
    F.label(ctx,titles[frame],48,62,1,{size:44});
    F.label(ctx,subtitles[frame],48,111,1,{size:36,weight:400,color:C.textDim});
  }
  function caption(ctx,text,x,y) { H.label(ctx,text,[x,y-44],{p:1}); }
  function note(ctx,text,x,y) { F.label(ctx,text,x,y,1,{size:36,color:C.textDim,align:'center'}); }
  function cast(ctx,page) {
    for(let j=0;j<4;j++) {
      const c=H.characters[page*4+j],col=j%2,row=Math.floor(j/2),cx=col?950:330,fy=row?606:330,height=164*c.stature;
      const xx=[cx-175,cx,cx+175];
      ['front','threeQuarter','side'].forEach((view,i)=>EX.peopleCast.draw(ctx,xx[i],fy,height,{character:c.id,view,t:1.1,p:1,labels:false,highlight:j===1?0.7:0}));
      ['Front','3/4','Side'].forEach((txt,i)=>note(ctx,txt,xx[i],fy+36));
      caption(ctx,`${c.name} / ${c.age}`,cx,fy+80);
    }
  }
  function poses(ctx,page) {
    const names=page?['thinking','celebrating','worried','talkingPair','sitting']:['standing','walking','pointing','presenting'];
    if(!page) names.forEach((pose,i)=>{
      const x=160+i*320;
      EX.peoplePoses.draw(ctx,x,574,330,{pose,character:H.characters[i+2].id,t:1.1,phase:0,p:1,view:i===1?'side':'front',labels:false});
      caption(ctx,pose[0].toUpperCase()+pose.slice(1),x,643);
    });
    else {
      names.slice(0,3).forEach((pose,i)=>{
        const x=210+i*420;
        EX.peoplePoses.draw(ctx,x,350,180,{pose,character:H.characters[i+4].id,t:1.1,p:1,labels:false});
        caption(ctx,pose[0].toUpperCase()+pose.slice(1),x,393);
      });
      EX.peoplePoses.draw(ctx,340,627,190,{pose:'talkingPair',character:'remy',partner:'nia',t:1.1,p:1,labels:false});
      caption(ctx,'Talking pair',340,673);
      EX.peoplePoses.draw(ctx,970,627,210,{pose:'sitting',character:'kit',t:1.1,p:1,labels:false});
      caption(ctx,'At a desk',970,673);
    }
  }
  function expressions(ctx,page) {
    const names=page?['angry','confused','thinking']:['neutral','happy','sad','surprised'];
    const gap=page?400:305,start=page?240:180;
    names.forEach((expression,i)=>{
      const x=start+i*gap;
      EX.peopleExpressions.draw(ctx,x,320,88,{expression,character:H.characters[(i+page*4)%8].id,p:1,t:1.1,labels:false});
      EX.peopleCast.draw(ctx,x,590,100,{character:H.characters[(i+page*4)%8].id,expression,pose:expression==='thinking'?'thinking':'standing',p:1,t:1.1,labels:false});
      caption(ctx,expression[0].toUpperCase()+expression.slice(1),x,650);
    });
  }
  function roles(ctx,page) {
    const names=page?['construction','astronaut','pilot','programmer']:['scientist','doctor','soldier','spy','teacher'];
    const gap=page?305:245,start=page?175:150;
    names.forEach((role,i)=>{
      const x=start+gap*i;
      EX.peopleRoles.draw(ctx,x,559,page?310:285,{role,character:H.characters[(i+page*4)%8].id,t:1.1,p:1,labels:false});
      caption(ctx,role[0].toUpperCase()+role.slice(1),x,632);
    });
  }
  function crowd(ctx,page) {
    EX.peopleCrowd.draw(ctx,310,150,{count:40,columns:10,highlight:page?[1,4,7,10,13,16,19,22,25,28,31,34]:12,
      unit:page?25:1000000,cellW:66,cellH:91,p:1,t:1.1,labels:false});
    caption(ctx,page?'1 figure = 25 people':'1 figure = 1 million people',640,570);
    note(ctx,'12 of 40 highlighted',240,619);
    note(ctx,page?'300 of 1,000 people':'12 of 40 million',640,619);
    note(ctx,'= 30% in this example',1040,619);
    note(ctx,'Illustrative data only; no demographic encoding.',640,680);
  }
  function history(ctx,page) {
    const periods=page?['1800s','1940s']:['ancient','medieval'];
    periods.forEach((period,i)=>{
      const x=320+i*640;
      EX.peopleHistorical.draw(ctx,x,572,335,{period,character:i?'nia':'jo',p:1,t:1.1,labels:false});
      caption(ctx,EX.peopleHistorical.periods[period],x,648);
    });
  }
  const envelope=Object.freeze([0,0.2,0.8,0.4,0]);
  function narrator(ctx,page) {
    const time=page?2/24:0;
    EX.narrator2.draw(ctx,640,592,430,{p:1,t:time,motion:0,pose:'presenting',envelope,envelopeFps:24,labels:false});
    caption(ctx,'Full-body guide / fingers and thumb',640,638);
    note(ctx,page?'Frame 2: openness 0.8':'Frame 0: openness 0.0',640,686);
  }
  function interactions(ctx,page) {
    if(!page) {
      EX.peopleInteractions.draw(ctx,330,590,310,{kind:'handover',u:0.5,p:1,t:1.1,labels:false});
      caption(ctx,'Handing over',330,632);
      EX.peopleInteractions.draw(ctx,965,590,310,{kind:'argument',u:0.5,p:1,t:1.1,labels:false});
      caption(ctx,'Disagreement',965,632);
      note(ctx,'Both hands touch one parcel',330,683);
      note(ctx,'Illustrative turn-taking',965,683);
    } else {
      EX.peopleInteractions.draw(ctx,320,590,300,{kind:'working',p:1,t:1.1,labels:false});
      caption(ctx,'Working together',320,632);
      EX.peopleInteractions.draw(ctx,958,590,280,{kind:'teaching',p:1,t:1.1,labels:false});
      caption(ctx,'Teaching',958,632);
      note(ctx,'A shared laptop and desk',320,683);
      note(ctx,'A symbolic connection diagram',958,683);
    }
  }
  const pages=[cast,poses,expressions,roles,crowd,history,narrator,interactions];
  window.SCENE={explain:true,fps:24,duration:16/24,
    draw(ctx,t,frame) {
      const f=Math.floor(F.clamp(H.num(frame),0,15));
      F.ground(ctx,1280,720,1.1,{motes:{n:35,seed:17}});
      title(ctx,f); pages[Math.floor(f/2)](ctx,f%2);
    }
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
