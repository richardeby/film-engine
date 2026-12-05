/* scenes/musicvideo/moves/throwball.js [FIGURE move, Codex, 2026-12-04]: Wind up, step and release on beat two; a continuous offstage return supplies the next ball. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  const K=[{u:0,x:.16,y:.61,z:.18},{u:.065,x:.02,y:.75,z:.29},{u:.125,x:-.10,y:.91,z:.20},{u:.20,x:-.07,y:.98,z:.21},
    {u:.25,x:.20,y:.94,z:.20},{u:.36,x:.245,y:.64,z:.16},{u:.55,x:.15,y:.59,z:.18},
    {u:.88,x:.16,y:.61,z:.18},{u:1,x:.16,y:.61,z:.18}].map(k=>({...k,stop:true}));
  const hand=u=>['x','y','z'].map(f=>U.track(K,u,f));
  const release=hand(.25),receive=hand(.88);
  // All replacement travel is explicit: outbound arc, a high offstage bridge, incoming arc.
  const bridge=[{u:.48,x:2.8,y:1.65},{u:.58,x:3.2,y:2.7},{u:.68,x:2.8,y:1.65}].map(k=>({...k,stop:true}));
  function ball(u){
    if(u<.25||u>=.88)return hand(u);
    if(u<.48){const t=(u-.25)/.23;return [U.lerp(release[0],2.8,t),U.lerp(release[1],1.65,t)+.8*t*(1-t),.20];}
    if(u<.68)return [U.track(bridge,u,'x'),U.track(bridge,u,'y'),.20];
    const t=(u-.68)/.20;return [U.lerp(2.8,receive[0],t),U.lerp(1.65,receive[1],t)+.65*t*(1-t),U.lerp(.20,receive[2],t)];
  }
  F.define('throwball',{
    about:'wind up, step and throw overhand on the beat, then receive another ball',
    beats:4,accent:[.25],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({dip:.018,width:.085,toe:0});
      const turn=U.pulse(u,.125,.12)-U.pulse(u,.32,.14);
      p.hips.yaw=-.13*turn;p.spine.twist=-.13*turn;p.root.x=-.012*turn;
      p.head.turn=.10*turn;p.head.nod=-.04*U.pulse(u,.25,.12);p.breath=.45+.04*U.hash(o.seed||0,608);
      // Left foot makes a short eased step, then returns in the air.
      let step=0,lift=0;
      if(u>=.10&&u<.25){const t=(u-.10)/.15;step=U.smooth(t);lift=.065*Math.pow(Math.sin(Math.PI*t),2);}
      else if(u>=.25&&u<.55)step=1;
      else if(u>=.55&&u<.75){const t=(u-.55)/.20;step=1-U.smooth(t);lift=.065*Math.pow(Math.sin(Math.PI*t),2);}
      p.legL.ik=[.065*step,F.ANKLE+lift,-.085];
      p.armL.swing=.15+.9*U.pulse(u,.125,.17);p.armL.bend=.3;p.armL.hand='open';
      const r=F.solve(p),R=hand(u);grip(p,r,'R',R,[-.4,-1,1]);
      p.props=[{piece:"objBall",at:"handR",o:{component:"body",geometry:{"body":{type:'ball',at:ball(u),r:.035,col:'#ffb650',depth:-.015}}}}];
      p.meta={grips:{R},ball:ball(u),held:u<=.25||u>=.88,release:.25};return p;
    }
  });
})();
