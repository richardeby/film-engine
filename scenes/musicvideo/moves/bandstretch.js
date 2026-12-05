/* scenes/musicvideo/moves/bandstretch.js [FIGURE move, Codex, 2026-12-04]:
   Pull a resistance band at chest height then overhead in four beats. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U;
  const K=[{u:0,v:0},{u:.25,v:0},{u:.48,v:1},{u:.75,v:1},{u:1,v:0}].map(k=>({...k,stop:true}));
  F.define('bandstretch',{about:'pull a bright resistance band apart at the chest and then overhead',beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const up=U.track(K,u,'v'),pull=U.dip(u,4),p=F.stand({dip:.008,toe:0});p.breath=.4+.08*pull;p.head.nod=-.08*up;p.head.tilt=.02*(U.hash(o.seed||0,2506)-.5);
      const transit=Math.sin(Math.PI*up);
      for(const [s,z] of [['L',-1],['R',1]])Object.assign(p['arm'+s],{ik:[.05-.06*transit,-.09+.275*up,z*(.19+.07*(1-.5*up)*pull+.06*transit+.06*up)],elbow:[-.8,-.5,z],hand:'fist'});
      // Lift outside the head silhouette. The slack band bows forward past the head
      // during transit, and becomes straight again at either exercise height.
      const r=F.solve(p),mid=U.v.lerp(r.armL.hand,r.armR.hand,.5);mid[0]+=.20*transit;
      p.props=[];for(const s of ['L','R'])p.props.push({piece:"objResistanceBand",at:'hand'+s,o:{component:"support",geometry:{"support":{type:'stick',a:'hand'+s,b:mid,r:.010-.003*pull,col:'#ef5caa'}}}},
        {piece:"objResistanceBand",at:'hand'+s,o:{component:"support",geometry:{"support":{type:'stick',a:['hand'+s,[0,.007,0]],b:U.v.add(mid,[0,.007,0]),r:.0025,col:'#ffabd0'}}}});return p;
    }});
})();
