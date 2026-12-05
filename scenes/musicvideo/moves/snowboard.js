/* scenes/musicvideo/moves/snowboard.js [FIGURE move, Codex, 2026-12-04]: Four-beat heel and toe carves in a sideways stance; deck and soles share a transform. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  const tilt=(q,a)=>[q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a),q[2]];
  
  F.define('snowboard',{
    about:'carve heel side and toe side with a soft knee drive and snow spray',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const a=T*u,c=Math.cos(a),s=Math.sin(a),pitch=-.14*c,y=.07+.008*Math.cos(2*a),v=.97+.06*U.hash(o.seed||0,17007);
      const p=F.stand({toe:0});p.root.y=y+.365;p.root.x=.055*c;p.root.z=.025*s;
      p.spine.lean=.12+.27*v*c;p.spine.twist=.25*s;p.head.turn=-.35;p.head.nod=.04;
      const at=[0,y,0],supports={};
      for(const [side,sg] of [['L',-1],['R',1]]){const ankle=V.add(at,tilt([0,F.ANKLE,sg*.18],pitch));Object.assign(p['leg'+side],{ik:ankle,foot:-pitch,yaw:0});supports[side]=ankle;}
      for(const [side,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+side],{swing:.55+.32*c,spread:.85+sg*.15*s,bend:.38,hand:'open'});
      const spray=U.pulse(u,0,.13)+U.pulse(u,.5,.13);
      p.props=[{piece:"objSnowboard",at:"ankleR",o:{component:"snowboard-board",geometry:{"snowboard-board":{type:'snowboard_board',at,pitch}}}},...[-1,1].map(sg=>({piece:"objGlow",at:"ankleL",o:{component:"glow",geometry:{"glow":{type:'glow',at:[sg*.17,.075,-.35],r:.14,col:'#bcecff',a:.7*spray*(.5+.5*sg*c)}}}}))];
      p.meta={supports,board:{at,pitch}};return p;
    }
  });
})();
