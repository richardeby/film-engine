/* scenes/musicvideo/moves/leanwall.js [FIGURE move, Codex, 2026-12-04]: Relaxed wall
   lean of about eleven degrees, right shoulder resting at the wall, ankles crossed,
   upright head and one hand at the hip. Front and side keep the figure visible. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('leanwall', {
    about:'lean a shoulder on a wall, ankles crossed, one hand at the hip',
    beats:4,accent:[0],hold:null,travel:0,views:['front','3q'],
    pose(u,o) {
      const p=F.stand({toe:0}),s=U.TAU*U.hash(o.seed||0,410);
      p.root.y=.495;p.root.z=.075;p.spine.side=.14;p.head.tilt=-1.4*p.spine.side;
      p.hips.roll=.16; // Lift the outside hip over its support; relax the crossed leg.
      p.breath=.35+.10*Math.sin(U.TAU*u+s);p.head.turn=.23*Math.sin(U.TAU*u+s);
      // Outside leg carries the weight; inside toe crosses in front. Both contacts
      // stay .26-.28 from the wall, with the supporting knee only softly bent.
      p.legL.ik=[0,F.ANKLE,-.02];p.legR.foot=.9;p.legR.ik=F.footAt(.09,-.04,.9,'ball');
      p.armL.ik=[.01,-.015,-.095];p.armL.from='hip';p.armL.elbow=[-.4,-.2,-1];p.armL.hand='open';
      p.armR.hand='open';p.armR.swing=.02;p.armR.bend=.15;p.armR.spread=-.05;
      // Solve once to keep the shoulder skin on the fixed inner wall, even while breathing.
      const r=F.solve(p);p.root.z+=.24-.034-r.armR.sh[2];
      // Claude, 2026-12-04: mirrored so the wall stands on the figure's LEFT. The side and three-quarter views look
      // from the figure's right, so they now see the figure in front of the wall instead of hidden behind it
      const m=F.mirror(p);
      m.props=[{piece:"objWall", at:"handL", o:{component:"body", geometry:{"body":{type:'box',at:[0,.54,-.29],size:[.48,1.08,.1],depth:.08,col:'#53518c',top:'#7975ad'}}}}];
      return m;
    },
  });
})();
