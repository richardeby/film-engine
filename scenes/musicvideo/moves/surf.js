/* scenes/musicvideo/moves/surf.js [FIGURE move, Codex, 2026-12-04]: Four-beat swell on a pitching surfboard; both soles are carried rigidly by its deck. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  const tilt=(q,a)=>[q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a),q[2]];
  
  F.define('surf',{
    about:'ride a rolling swell with fixed feet and wide balancing arms',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const a=T*u,s=Math.sin(a),pitch=.085*s,y=.115+.024*Math.cos(a),v=.97+.06*U.hash(o.seed||0,17006);
      const p=F.stand({toe:0});p.root.y=y+.37+.025*Math.cos(a);p.root.x=-.035*s;p.spine.lean=.18+.14*v*s;p.spine.twist=.18;p.head.nod=-.05;
      const at=[0,y,0],supports={};
      for(const [side,x,z] of [['L',-.18,-.06],['R',.18,.06]]){
        const ankle=V.add(at,tilt([x,F.ANKLE,z],pitch));Object.assign(p['leg'+side],{ik:ankle,foot:-pitch,yaw:0});supports[side]=ankle;
      }
      for(const [side,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+side],{swing:.5+.23*sg*s,spread:1.02+.14*sg*s,bend:.25,hand:'open',fingers:[.4,.1,sg]});
      p.props=[{piece:"objSurfboard",at:"ankleR",o:{component:"surf-board",geometry:{"surf-board":{type:'surf_board',at,pitch}}}},{piece:"objGlow",at:"ankleR",o:{component:"glow",geometry:{"glow":{type:'glow',at:[0,y-.045,0],r:.48,col:'#2ecce9',a:.55+.13*Math.cos(a)}}}}];
      p.meta={supports,board:{at,pitch}};return p;
    }
  });
})();
