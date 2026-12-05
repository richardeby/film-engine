/* scenes/musicvideo/moves/dab.js [FIGURE move, Codex, 2026-12-04]: Four-beat alternating dabs: hit on one and three, hold, release through low hands. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  // The seam is inside the right dab's hold; the other side uses the same half-cycle.
  function hit(v){return v<.25?1:v<.50?1-U.smooth(U.seg(v,.25,.50)):v<.77?0:U.smooth(U.seg(v,.77,1));}
  F.define('dab',{
    about:'hit a diagonal dab, hold the silhouette and switch to the other side',
    beats:4,accent:[0,.5],hold:[.02,.11],travel:0,views:['front','3q'],
    pose(u,o){
      const v=U.fract(2*u),side=u<.5?1:-1,k=hit(v),a=.97+.06*U.hash(o.seed||0,1109);
      // In the pickup, prepare the NEXT side so each accent lands in its own pose.
      const s=v>=.77?-side:side;
      const p=F.stand({width:.115,toe:0,dip:.018+.025*k});p.root.z=.025*s*k;
      p.spine.side=.15*s*k;p.spine.lean=.08*k;p.head.nod=.52*k;p.head.turn=.40*s*k;p.head.tilt=.23*s*k;p.breath=.4;
      const r=F.solve(p);
      for(const [key,sg] of [['armL',-1],['armR',1]]){
        const straight=sg===-s,target=straight?U.v.add(U.v.sub(r[key].sh,r.neck),[0,.2155,sg*.2155]):[.105,.015,-s*.075];
        p[key].ik=[target[0]*k+.03*(1-k),target[1]*k-.27*(1-k),target[2]*k+sg*.12*(1-k)];
        const hint=straight?[-.5,-.3,sg]:[.15,.2,s*1.6];
        p[key].elbow=U.v.lerp([-.55,-.8,sg*.8],hint,k);
        p[key].hand='open';p[key].fingers=straight?[0,.8,-s]:[0,-.2,-s];
      }
      p.shrug=.12*a*k;return p;
    }
  });
})();
