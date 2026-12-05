/* scenes/musicvideo/moves/carrybaby.js [FIGURE move, Codex, 2026-12-04]: Four beats: cradle a faceless wrapped bundle and rock with soft knees. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('carrybaby',{
    about:'cradle a wrapped bundle and rock gently from side to side',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const rock=Math.sin(TAU*u),p=F.stand({toe:0,dip:.008+.011*U.dip(u,4)});
      p.root.z=.017*rock;p.spine.side=.045*rock;p.head.nod=.19;p.head.tilt=.06*rock;
      p.breath=.4+.035*Math.sin(TAU*u+U.hash(o.seed||0,3911));
      const r=F.solve(p),c=V.add(r.neck,[.16,-.157,.018*rock]);
      const a=V.add(c,[0,-.018,-.105]),b=V.add(c,[0,.018,.105]);
      const L=V.add(V.lerp(a,b,.18),[0,-.053,0]),R=V.add(V.lerp(a,b,.82),[0,-.053,0]);
      grip(p,r,'L',L);grip(p,r,'R',R);p.armL.hand=p.armR.hand='open';
      p.armL.fingers=p.armR.fingers=[1,.2,0];
      p.props=[{piece:"objWrappedBundle",at:"handL",o:{component:"carrybaby-bundle",geometry:{"carrybaby-bundle":{type:'carrybaby_bundle',a,b}}}}];p.meta={grips:{L,R},bundle:{a,b,r:.069}};return p;
    }
  });

})();
