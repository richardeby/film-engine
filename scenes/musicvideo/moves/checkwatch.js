/* scenes/musicvideo/moves/checkwatch.js [FIGURE move, Codex, 2026-12-04]: Raise and roll the left wrist, look down, react and lower. Four beats; hold the oh. opts: seed, t. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('checkwatch',{about:'lift and turn the watch, look down, then lift the head in surprise',
    beats:4,accent:[.25,.5],hold:[.50,.65],travel:0,views:['3q','front'],
    pose(u,o){
      const k=env(u,.02,.25,.70,.95),oh=env(u,.38,.5,.65,.78),p=F.stand({dip:.007+.006*oh});
      p.head.nod=.39*k-.55*oh;p.spine.lean=.035*k-.045*oh;p.shrug=.12*oh;
      p.breath=.35+.035*Math.sin((o.t===undefined?TAU*u:o.t*2)+U.hash(o.seed||0,1502));
      p.armR.swing=.02;p.armR.bend=.12;p.armR.hand='open';
      p.armL.ik=[.035+.15*k,-.29+.20*k,-.12+.10*k];p.armL.elbow=[-.6,-.8,-.6];p.armL.hand='fist';
      const r=F.solve(p),angle=.85*k;
      p.props=[{piece:"objWatch",at:"handL",o:{component:"checkwatch-watch",geometry:{"checkwatch-watch":{type:'checkwatch_watch',at:'wristL',axis:r.armL.dir,face:[.009*Math.sin(angle),.019*Math.sin(angle),-.018*Math.cos(angle)]}}}}];
      p.meta={watch:r.armL.wrist};return p;
    }});

})();
