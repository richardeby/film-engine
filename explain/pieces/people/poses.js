/* EXPLAIN.peoplePoses.draw(ctx,x,feetY,height,o) -> anchors (or pair anchors).
   o: {pose:'standing'|'walking'|'pointing'|'presenting'|'thinking'|
     'celebrating'|'worried'|'talkingPair'|'sitting', character, partner,
     p:build,t,phase:walk cycles,from,blend:pose blend,target:[screenX,screenY],
     view,facing,expression,motion,highlight,labels,label,lx,ly,side,alpha}.
   Walking is a stationary symbolic cycle; move x separately for travel.
   sitting includes a chair and desk. talkingPair uses x as pair midpoint. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers;
  const names=Object.freeze(['standing','walking','pointing','presenting','thinking','celebrating','worried','talkingPair','sitting']);
  const titles={standing:'Standing',walking:'Walking',pointing:'Pointing',presenting:'Presenting',thinking:'Thinking',celebrating:'Celebrating',worried:'Worried',talkingPair:'Talking pair',sitting:'At a desk'};
  function draw(ctx,x,y,size,o={}) {
    const pose=H.pick(o.pose,names,'standing'),t=H.num(o.t),p=window.EXPLAIN.parts.build(H.unit(o.p)),s=H.num(size,240)/240;
    let a;
    if(pose==='talkingPair') {
      const turn=F.mod(t,4)<2;
      const left=H.person(ctx,x-57*s,y,size,Object.assign({},o,{view:'threeQuarter',facing:1,pose:turn?'talking':'standing',mouth:turn?0.35+0.2*Math.sin(t*12):0}));
      const right=H.person(ctx,x+57*s,y,size,Object.assign({},o,{character:o.partner||'nia',view:'threeQuarter',facing:-1,pose:turn?'standing':'talking',p:window.EXPLAIN.parts.progress(F.stagger(p,1,2,0.2)),mouth:turn?0:0.35+0.2*Math.sin(t*12)}));
      a={left,right,chest:[x,y-140*s]};
    } else {
      if(pose==='sitting') H.chair(ctx,x,y,s,o);
      const expression=o.expression||(pose==='celebrating'?'happy':pose==='worried'?'sad':pose==='thinking'?'thinking':'neutral');
      a=H.person(ctx,x,y,size,Object.assign({},o,{pose,expression}));
      if(pose==='sitting') H.desk(ctx,x,y,s,Object.assign({},o,{p:window.EXPLAIN.parts.progress(F.stagger(p,1,2,0.2))}));
    }
    if(H.unit(o.alpha)>0) window.EXPLAIN.parts.link(ctx, "label", 'label', "person", () => (H.label(ctx,o.label||titles[pose],[x,y],o)));
    return a;
  }
  H.register('peoplePoses',{draw,names});
})();
