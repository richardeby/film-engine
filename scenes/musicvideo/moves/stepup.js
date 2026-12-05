/* scenes/musicvideo/moves/stepup.js [FIGURE move, Codex, 2026-12-04]: Right lead up
   and down a low step. Both soles settle before transferring the weight. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U;
  const K=[{u:0,x:0,y:.485},{u:.25,x:.10,y:.480},{u:.5,x:.21,y:.605},{u:.70,x:.10,y:.480},{u:.75,x:.10,y:.480},{u:1,x:0,y:.485}].map(k=>({...k,stop:true}));
  function foot(u,start,down,z){
    let t=U.seg(u,start,start+.25),e=U.smooth(t),x=.21*e,y=.12*e+.085*Math.sin(Math.PI*t)**2;
    if(u>=down){t=U.seg(u,down,down+.25);e=1-U.smooth(t);x=.21*e;y=.12*e+.085*Math.sin(Math.PI*t)**2;}
    return [x,F.ANKLE+y,z];
  }
  F.define('stepup',{
    about:'step up right then left, stand tall and step back down right then left',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.x=U.track(K,u,'x');p.root.y=U.track(K,u,'y');
      p.legR.ik=foot(u,0,.5,.075);p.legL.ik=foot(u,.25,.75,-.075);
      p.spine.lean=.07;p.head.nod=.06;p.breath=.3+.04*U.hash(o.seed||0,905);
      p.armR.swing=.10-.22*Math.sin(U.TAU*u);p.armL.swing=.10+.22*Math.sin(U.TAU*u);
      p.armR.bend=p.armL.bend=.4;p.armR.hand=p.armL.hand='open';
      p.props=[{piece:"objStep",at:"ankleR",o:{component:"body",geometry:{"body":{type:'box',at:[.265,.06,0],size:[.23,.12,.34],col:'#5265b5',top:'#899bea'}}}}];return p;
    }
  });
})();
