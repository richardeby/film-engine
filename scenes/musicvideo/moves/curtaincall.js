/* scenes/musicvideo/moves/curtaincall.js [FIGURE move, Codex, 2026-12-04]: Eight-beat curtain call.
   Both hands wave, right hand meets the heart, deep bow, point to the crowd, return. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,w:0,h:0,b:0,p:0},{u:.125,w:1,h:0,b:0,p:0},{u:.25,w:1,h:0,b:0,p:0},
    {u:.375,w:0,h:1,b:0,p:0},{u:.5,w:0,h:1,b:1,p:0},{u:.625,w:0,h:1,b:1,p:0},
    {u:.75,w:0,h:0,b:0,p:1},{u:.84,w:0,h:0,b:0,p:1},{u:1,w:0,h:0,b:0,p:0}].map(k=>({...k,stop:true}));
  F.define('curtaincall',{
    about:'wave to the crowd, touch the heart, bow deeply and salute the audience',
    beats:8,accent:[.125,.375,.5,.75],hold:[.5,.625],travel:0,views:['3q','front'],
    pose(u,o){
      const w=U.track(K,u,'w'),h=U.track(K,u,'h'),b=U.track(K,u,'b'),point=U.track(K,u,'p');
      const p=F.stand({toe:0,dip:.01+.022*b});p.root.x=-.025*b;
      p.spine.lean=.86*b;p.spine.bend=.10*b;p.head.nod=.15*b-.08*point;p.breath=.4;
      const wave=.025*Math.sin(U.TAU*12*u)*w*(.97+.06*U.hash(o.seed||0,2308));
      Object.assign(p.armL,{ik:[.045,-.26+.42*w,-.16-.07*w+wave],elbow:[-.55,-.7,-1],hand:'open'});
      const r=F.solve(p),rest=V.add(r.neck,[.07,-.26,.16]),raised=V.add(r.neck,[.035,.16,.23+wave]);
      const heart=V.add(V.addk(V.lerp(r.waist,r.neck,.68),r.chestFwd,.085),[0,0,.015]);
      let target=V.lerp(V.lerp(rest,raised,w),heart,h);
      target=V.lerp(target,V.add(r.neck,[.23,-.025,.20]),point);
      const hint=[-.6,-.7,.9],q=F.ik(r.armR.sh,target,F.BONES.upper,F.BONES.fore+F.HAND,hint);
      Object.assign(p.armR,{ik:V.addk(target,V.norm(V.sub(q.mid,target)),F.HAND),from:'floor',elbow:hint,hand:point>.35?'point':'open',fingers:point>.35?[1,.1,.5]:[0,.3,-1]});
      if(h<.5&&point<.35)p.armR.fingers=[0,1,0];
      p.meta={grips:{R:target},heart};return p;
    }
  });
})();
