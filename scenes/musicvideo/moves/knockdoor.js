/* scenes/musicvideo/moves/knockdoor.js [FIGURE move, Codex, 2026-12-04]: Three contacts on beats one, two and its and; step back, wait and return. Four beats. opts: seed, t. 
   Shared-object switch deferred: legacy track composition requires private props. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('knockdoor',{about:'knock three times, step back from the far-side door and wait',
    beats:4,accent:[0,.25],hold:[.58,.76],travel:0,views:['side','3q'],
    pose(u,o){
      const back=env(u,.43,.58,.78,.94),raised=1-env(u,.42,.54,.80,.96),p=F.stand({dip:.020,toe:0});
      p.root.x=.035-.065*back;p.spine.lean=.065*raised;
      const w=u<.58?U.seg(u,.43,.58):u<.78?1:1-U.seg(u,.78,.94);
      p.legR.ik=[-.10*U.smooth(w),F.ANKLE+.045*Math.pow(Math.sin(Math.PI*w),2),.075];
      p.head.turn=-.23*raised+.35*back*Math.sin(TAU*2*u);p.head.nod=.035;
      p.breath=.35+.035*Math.sin((o.t===undefined?TAU*u:o.t*2)+U.hash(o.seed||0,1509));
      p.armL.bend=.16;p.armL.hand='open';
      const hit=U.pulse(u,0,.055)+U.pulse(u,.25,.055)+U.pulse(u,.375,.045),r=F.solve(p);
      const R=V.lerp(V.add(r.armR.sh,[.035,-.29,.025]),[.235+.04*hit,.735,-.065],raised);
      grip(p,r,'R',R,[-.65,-.9,.6]);
      p.props=[{type:'box',at:[.31,.56,-.235],size:[.025,1.12,.37],col:'#568dbe',top:'#83c3dc'},
        {type:'box',at:[.293,.79,-.26],size:[.008,.40,.23],col:'#6aa6ca'},
        {type:'box',at:[.293,.29,-.26],size:[.008,.34,.23],col:'#6aa6ca'},
        {type:'plate',at:[.284,.57,-.085],axis:[1,0,0],r:.021,th:.014,col:'#e9b65a'}];
      p.meta={grips:{R},knocks:[0,.25,.375],doorSurface:.2975};return p;
    }});

})();
