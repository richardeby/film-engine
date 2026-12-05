/* scenes/musicvideo/moves/tapdance.js [FIGURE move, Codex, 2026-12-04]: Four-beat heel-toe phrase.
   Stamp on one, heel/toe pivots, a lifted shuffle and an open finish on four. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,PI=Math.PI;
  function foot(u,sg){
    const z=sg*.085;
    if(sg===1&&(u>=.86||u<.04)){
      const w=U.seg(u>=.86?u:u+1,.86,1),lift=.075*Math.sin(PI*w)**2;
      return {ik:[0,F.ANKLE+lift,z],foot:0};
    }
    if(sg===-1&&u>=.36&&u<=.75){
      const w=U.seg(u,.36,.75),e=U.smooth(U.seg(w,.15,.85));
      return {ik:[.15*Math.sin(PI*e)**2,F.ANKLE+.065*Math.sin(PI*w)**2,z],foot:0};
    }
    const heel=sg===1?U.bump(u,.125,.125):0,ball=sg===1?U.bump(u,.375,.125):U.bump(u,.125,.125);
    const pitch=-.30*heel+.40*ball,pivot=pitch<0?'heel':'ball',x=pitch<0?-F.BONES.heel:F.BONES.ball;
    return {ik:F.footAt(x,z,pitch,pivot),foot:pitch};
  }
  F.define('tapdance',{
    about:'stamp, heel and toe taps, a lifted shuffle and a wide showtime finish',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const finish=U.pulse(u,.75,.13),p=F.stand({toe:0,width:.085,dip:.018+.014*U.dip(u,4)});
      Object.assign(p.legR,foot(u,1));Object.assign(p.legL,foot(u,-1));
      p.root.z=.015*Math.sin(U.TAU*u);p.spine.lean=.035-.05*finish;p.head.nod=.04+.12*U.pulse(u,0,.07)-.1*finish;
      p.breath=.4+.02*U.hash(o.seed||0,2310);
      for(const [key,sg] of [['armL',-1],['armR',1]])Object.assign(p[key],{
        swing:(-.08+sg*.25*Math.sin(U.TAU*2*u))*(1-finish)+.4*finish,
        bend:.45*(1-finish)+.12*finish,spread:.15+1.15*finish,hand:'open'});
      return p;
    }
  });
})();
