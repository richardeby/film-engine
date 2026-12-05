/* scenes/musicvideo/moves/puppet.js [FIGURE move, Codex, 2026-12-04]: Four-beat sock-puppet conversation.
   A blank sock with a mouth slit chats on the beats, turns inward, gets a laugh. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  F.define('puppet',{
    about:'a bright sock puppet talks on the beat and turns to make its owner laugh',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const chat=U.dip(u,4),turn=U.pulse(u,.5,.28),laugh=U.pulse(u,.75,.22),a=.97+.06*U.hash(o.seed||0,2309);
      const p=F.stand({toe:0,dip:.01+.018*laugh*U.dip(u,8)});
      p.spine.lean=-.07*laugh;p.head.turn=.35*turn;p.head.nod=-.12*laugh+.055*chat;p.breath=.4+.2*laugh;
      Object.assign(p.armR,{ik:[-.015,.015+.012*chat,.28],elbow:[-.55,-.8,1],hand:chat>.5?'open':'fist',fingers:[1,.3,0]});
      Object.assign(p.armL,{swing:.06+.25*laugh,bend:.3+.5*laugh,spread:.16,hand:'open'});
      const r=F.solve(p),h=r.armR.hand,dir=V.norm([1-.7*turn,0,-turn]),gap=.025*chat*a;
      const tip=V.add(V.addk(h,dir,.072),[0,.06+gap,0]),jaw=V.add(V.addk(h,dir,.072),[0,.024-gap*.3,0]);
      p.props=[{piece:'objSockPuppet',at:'handR',o:{placement:{type:'puppet_sock',at:h,tip,jaw}}}];p.meta={grips:{R:h},puppetTip:tip,puppetJaw:jaw};return p;
    }
  });
})();
