/* scenes/musicvideo/moves/footballthrow.js [FIGURE move, Codex, 2026-12-04]: A drop
   step, high ear-side ball, hip-led pass and a spiral with an offstage replacement. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  
  const K=[{u:0,x:.13,y:.70,z:.20},{u:.15,x:-.07,y:.89,z:.23},{u:.32,x:-.07,y:.94,z:.21},
    {u:.5,x:.21,y:.94,z:.19},{u:.62,x:.25,y:.67,z:.13},{u:.78,x:.13,y:.70,z:.20},{u:1,x:.13,y:.70,z:.20}].map(k=>({...k,stop:true}));
  const hand=u=>['x','y','z'].map(f=>U.track(K,u,f));
  function ball(u){
    if(u<=.5||u>=.94)return hand(u);
    const a=hand(.5),b=hand(.94);
    // The outgoing ball continues offstage. A separate supply ball enters at .80.
    if(u<.80){const t=(u-.5)/.22;return [a[0]+3*t,a[1]+.8*t-.5*t*t,a[2]];}
    const t=(u-.80)/.14;return [U.lerp(3.21,b[0],t),U.lerp(1.24,b[1],t)+.65*t*(1-t),.20];
  }
  F.define('footballthrow',{
    about:'drop back, aim, lead with the hips and send a spiral pass on beat three',
    beats:4,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({width:.085,toe:0,dip:.025}),load=U.smooth(U.seg(u,0,.18))*(1-U.smooth(U.seg(u,.34,.52))),follow=U.pulse(u,.60,.22);
      p.hips.yaw=.24*load-.23*follow;p.spine.twist=.22*load-.2*follow;p.root.x=-.035*load+.02*follow;
      p.head.turn=-.18*load;p.head.nod=-.05;p.breath=.4+.03*U.hash(o.seed||0,908);
      const t=u<.55?U.seg(u,0,.18):U.seg(u,.68,.9),back=u<.55?U.smooth(t):1-U.smooth(t);
      p.legR.ik=[-.10*back,F.ANKLE+.06*Math.sin(Math.PI*t)**2,.085];
      p.armL.swing=.2+1.2*load;p.armL.bend=.22;p.armL.spread=.18;p.armL.hand='open';
      const r=F.solve(p),at=hand(u),h=[-.4,-1,1],q=F.ik(r.armR.sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
      Object.assign(p.armR,{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
      const held=u<=.5||u>=.94;p.props=[{piece:"objFootball",at:"handR",o:{component:"spiralFootball",geometry:{"spiralFootball":{type:'spiralFootball',at:ball(u),axis:held?[.7,.7,0]:[1,.15,0],spin:U.TAU*12*u}}}}];
      p.meta={grips:{R:at},ball:ball(u),held,release:.5};return p;
    }
  });
})();
