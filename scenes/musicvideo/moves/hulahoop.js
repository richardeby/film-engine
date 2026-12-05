/* scenes/musicvideo/moves/hulahoop.js [FIGURE move, Codex, 2026-12-04]: One hoop revolution per beat; individually sorted arcs surround the waist. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU,N=32;
  // Each small arc has its own floor points and therefore its own body-depth ordering.
  
  F.define('hulahoop',{
    about:'circle a bright hoop around the waist with rhythmic hip pushes',
    beats:1,accent:[0],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const a=T*u,s=Math.sin(a),c=Math.cos(a),v=.97+.06*U.hash(o.seed||0,17008);
      const p=F.stand({width:.115,dip:.025+.009*(1-c),toe:0});
      p.root.x=.031*v*c;p.root.z=.025*s;p.spine.lean=-.11*c;p.spine.side=-.12*s;
      p.head.tilt=.04*s;p.breath=.45;
      for(const [side,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+side],{ik:[-.025,.055,sg*.29],elbow:[-.5,-.5,sg],hand:'open',fingers:[0,1,sg*.3]});
      const center=V.add(F.solve(p).waist,[.13*c,0,.14*s]);
      const point=t=>V.add(center,[.21*Math.cos(t),.015*Math.cos(t-a),.24*Math.sin(t)]);
      p.props=Array.from({length:N},(_,i)=>({piece:"objHulaHoop", at:[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],"pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis","pelvis",[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]][i], o:{component:"hulahoop-arc", geometry:{"hulahoop-arc":{type:'hulahoop_arc',a:point(a+T*i/N),b:point(a+T*(i+1)/N),col:i<4?'#ffe46a':i%8<4?'#f35da7':'#ae64ef'}}}}));
      p.meta={hoop:center,revolution:a};return p;
    }
  });
})();
