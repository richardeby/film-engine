/* scenes/musicvideo/moves/pacing.js [FIGURE move, Codex, 2026-12-04]: Nervous eight-beat pacing.
   Three footfalls each way, three lifted turn steps at each end, zero net travel. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,PI=Math.PI,W=.075;
  const at=(x,side,yaw)=>V.add([x,F.ANKLE,0],V.rotY([0,0,side*W],yaw));
  const times=[0,.125,.25,.3125,.375,.4375,.5,.625,.75,.8125,.875,.9375];
  const xs=[.12,.24,.36,.30,.30,.30,.18,.06,-.06,0,0,0];
  const ys=[0,0,0,PI/3,2*PI/3,PI,PI,PI,PI,4*PI/3,5*PI/3,2*PI];
  const steps=times.map((end,i)=>({end,side:i%2?-1:1,yaw:ys[i],at:at(xs[i],i%2?-1:1,ys[i])}));
  F.define('pacing',{
    about:'three worried steps each way with a neck rub and lifted stepping turns',
    beats:8,accent:[0,.125,.25,.375,.5,.625,.75,.875],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const t=u>.938?u-1:u;
      let feet={L:at(0,-1,0),R:at(0,1,-PI/3)},yaw={L:0,R:-PI/3},body=0,lift=0;
      for(const s of steps){
        const start=s.end-.061;if(t<start)break;
        const w=U.seg(t,start,s.end),e=U.smooth(U.seg(w,.08,.92)),key=s.side>0?'R':'L';
        const target=s.at;
        feet[key]=V.lerp(feet[key],target,e);
        lift=.052*Math.sin(PI*w)**2;feet[key][1]+=lift;
        yaw[key]=U.lerp(yaw[key],s.yaw,e);body=U.lerp(body,s.yaw,U.smooth(w));
        if(t<s.end)break;
      }
      const p=F.stand({toe:0,dip:.027});
      p.root.x=(feet.L[0]+feet.R[0])/2;p.root.z=(feet.L[2]+feet.R[2])/2;p.root.yaw=body;
      p.legL.ik=feet.L;p.legR.ik=feet.R;p.legL.yaw=yaw.L;p.legR.yaw=yaw.R;
      p.spine.lean=.065;p.spine.bend=.025;p.head.nod=.30+.025*Math.sin(U.TAU*u);
      p.head.turn=-.08;p.breath=.36+.04*U.hash(o.seed||0,10001);
      p.armL.swing=.06-.20*lift/.052;p.armL.bend=.27;p.armL.hand='open';
      // Back of the neck: outside the head silhouette, never across the face.
      p.armR.ik=[-.065,.045,.145+.009*Math.sin(U.TAU*4*u)];
      p.armR.elbow=[-.5,-.5,1];p.armR.hand='open';
      return p;
    }
  });
})();
