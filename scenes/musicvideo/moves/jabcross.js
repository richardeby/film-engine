/* scenes/musicvideo/moves/jabcross.js [FIGURE move, Codex, 2026-12-04]: Jab and cross.
   Fists recoil beside the jaw; the rear hip and heel pivot together on the cross. opts: seed.
   Fixed 2026-12-04 (Codex): Rear heel crept during the cross pivot; clear the heel before yawing around the fixed ball. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('jabcross', {
    about:'snap a left jab and right cross from guard with a planted rear pivot',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const jab=U.pulse(u,0,.115),cross=U.pulse(u,.5,.115),p=F.stand({stagger:-.16,width:.075,toe:0,dip:.025});
      p.hips.yaw=-.23*cross;p.spine.twist=-.18*cross;p.spine.lean=.055*(jab+cross);
      p.legR.foot=.35*cross;p.legR.yaw=-.32*cross*U.smooth(U.seg(.35*cross,.02,.10));
      p.legR.ik=F.footAt(-.08+F.BONES.ball,.075,p.legR.foot,'ball',p.legR.yaw);
      for(const [s,z,h] of [['L',-1,jab],['R',1,cross]])Object.assign(p['arm'+s],{
        ik:[.095+.208*h,.035-.065*h,z*(.13-.035*h)],elbow:[-.65,-1,z*.35],hand:'fist',
      });
      p.head.turn=.25*cross;p.head.nod=.09;p.breath=.35+.1*(jab+cross)+.03*U.hash(o.seed||0,5009);
      return p;
    },
  });
})();
