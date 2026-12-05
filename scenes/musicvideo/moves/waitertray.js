/* scenes/musicvideo/moves/waitertray.js [FIGURE move, Codex, 2026-12-04]: Two-beat travelling service walk (0.36 units); level tray beside and behind the head on a backward-facing open palm, free hand behind the back. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist',hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function walking(u,D){
    const p=F.base();p.ground='fixed';p.root.x=D*u;p.root.y=.481+.005*Math.pow(Math.sin(TAU*u),2);p.root.z=.008*Math.sin(TAU*u);
    for(const [side,off,sg] of [['R',0,1],['L',.5,-1]]){
      const v=U.fract(u-off),home=.28*D+(side==='L'?(u<.5?-D/2:D/2):0),t=U.seg(v,.60,1);
      p['leg'+side].ik=[home+D*U.smooth(t),F.ANKLE+.055*Math.pow(Math.sin(Math.PI*t),1.5),sg*.065];
      p['leg'+side].from='floor';p['leg'+side].foot=0;p['leg'+side].toe=0;
    }
    p.hips.roll=-.018*Math.sin(TAU*u);return p;
  }
  
  F.define('waitertray',{about:'walk smoothly with a level loaded tray beside the head on an open palm',beats:2,accent:[0,.5],hold:null,travel:.36,views:['3q','side'],
    pose(u,o){
      const p=walking(u,.36);p.spine.lean=.025;p.head.nod=-.025;p.breath=.4+.02*Math.sin(TAU*u+U.hash(o.seed||0,1311));
      // Keep the carrying hand outside the right shoulder and behind the head.
      // The outward elbow puts the rising forearm behind the face in profile;
      // fixed floor height and sideways position isolate the tray from the walk.
      const R=[p.root.x-.115,.835,.29],L=[p.root.x-.085,.605,-.09],r=F.solve(p);
      grip(p,r,'R',R,'open',[-.6,-.3,1]);grip(p,r,'L',L,'open');p.armR.fingers=[-1,0,0];
      const tray=V.add(R,[-.045,.022,.015]);
      p.props=[{piece:"objServingTray",at:"handR",o:{component:"disc",geometry:{["disc"]:{type:'plate',at:tray,axis:[0,1,0],r:.133,th:.006,col:'#6447a4',ring:'#c4a2e9'}}}},
        {piece:"objPlate",at:"handR",o:{component:"body",geometry:{["body"]:{type:'plate',at:V.add(tray,[.055,.012,-.025]),axis:[0,1,0],r:.051,th:.004,col:'#f5e9cf',ring:'#4abdc8'}}}},
        {piece:"objPlate",at:"handR",o:{component:"body",geometry:{["body"]:{type:'plate',at:V.add(tray,[.055,.019,-.025]),axis:[0,1,0],r:.048,th:.004,col:'#f5e9cf',ring:'#4abdc8'}}}},
        {piece:"objGlass",at:"handR",o:{component:"waitertray-glass",geometry:{["waitertray-glass"]:{type:'waitertray_glass',at:V.add(tray,[-.045,.008,-.05])}}}},
        {piece:"objGlass",at:"handR",o:{component:"waitertray-glass",geometry:{["waitertray-glass"]:{type:'waitertray_glass',at:V.add(tray,[-.03,.008,.063])}}}}];
      p.meta={grips:{R,L},tray,palmTop:R[1]+.022};return p;
    }});

})();
