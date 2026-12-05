/* scenes/musicvideo/moves/karate.js [FIGURE move, Codex, 2026-12-04]: Eight-beat kata: low block, reverse punch, advancing step, rising block, punch and reset. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[
    [0,.08,-.18,.12,.08,-.18,-.12,0],
    [.10,.08,-.08,.16,.13,-.03,-.13,-.13],
    [.125,.22,-.23,.12,.08,-.18,-.12,-.15],
    [.20,.22,-.23,.12,.08,-.18,-.12,-.15],
    [.25,.08,-.18,.12,.285,-.06,-.10,.16],
    [.33,.08,-.18,.12,.285,-.06,-.10,.16],
    [.43,.10,-.16,.12,.10,-.17,-.12,0],
    [.5,-.08,.17,.24,.08,-.18,-.12,-.10],
    [.53,-.08,.17,.24,.08,-.18,-.12,-.10],
    [.625,.08,-.18,.12,.285,-.06,-.10,.16],
    [.75,.08,-.18,.12,.285,-.06,-.10,.16],
    [.90,.08,-.18,.12,.08,-.18,-.12,0],
    [1,.08,-.18,.12,.08,-.18,-.12,0]
  ].map(a=>a[0]<=.33?{u:a[0],rx:a[4],ry:a[5],rz:-a[6],lx:a[1],ly:a[2],lz:-a[3],tw:-a[7],stop:true}:{u:a[0],rx:a[1],ry:a[2],rz:a[3],lx:a[4],ly:a[5],lz:a[6],tw:a[7],stop:true});
  function step(u,a,b,x0,x1,z){const t=U.seg(u,a,b);return [U.lerp(x0,x1,U.smooth(U.seg(t,.15,.85))),F.ANKLE+.065*Math.sin(Math.PI*t)**2,z];}
  F.define('karate',{
    about:'block low, punch, step into a rising block and snap a second punch',
    beats:8,accent:[.125,.25,.5,.625],hold:[.65,.75],travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.06,width:.095,stagger:.14});
      const advance=U.smooth(U.seg(u,.34,.48))*(1-U.smooth(U.seg(u,.78,.94)));
      p.legL.ik=[.14,F.ANKLE,-.095];
      p.legR.ik=u<.34?[-.14,F.ANKLE,.095]:u<.48?step(u,.34,.48,-.14,.23,.095):u<.78?[.23,F.ANKLE,.095]:step(u,.78,.94,.23,-.14,.095);
      p.root.x=.035+.10*advance;p.spine.lean=.045;p.spine.twist=U.track(K,u,'tw');p.head.nod=.025;
      p.breath=.22+.02*U.hash(o.seed||0,17011);
      for(const [side,k,sg] of [['R','r',1],['L','l',-1]])Object.assign(p['arm'+side],{ik:['x','y','z'].map(f=>U.track(K,u,k+f)),elbow:[-.6,-.7,sg*.8],hand:'fist'});
      return p;
    }
  });
})();
