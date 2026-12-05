/* scenes/musicvideo/moves/robot.js [FIGURE move, Codex, 2026-12-04]: Four angular isolated poses, snap before each beat and hold with a short stop vibration. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  // Beat two isolates the forearms with the upper arms held; the other stops are square elbows.
  const K=[{r:0,l:1.55,rs:.14,ls:.55,rb:1.57,lb:1.57,t:-.20,h:.35,n:0},
    {r:0,l:1.55,rs:.14,ls:.55,rb:2.4,lb:.7,t:.20,h:-.35,n:.14},
    {r:.1,l:.1,rs:1.25,ls:.14,rb:1.57,lb:1.57,t:.20,h:.35,n:0},
    {r:.1,l:.1,rs:.14,ls:1.25,rb:1.57,lb:1.57,t:-.20,h:-.35,n:.14}];
  F.define('robot',{
    about:'angular arm isolations snap to the beat and stop dead with a head tick',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','side'],
    pose(u,o){
      const b=U.fract(u)*4,i=Math.floor(b),v=U.fract(b),q=U.smooth(U.seg(v,.80,1));
      const at=k=>U.lerp(K[i][k],K[(i+1)%4][k],q),a=.98+.04*U.hash(o.seed||0,1107);
      const jitter=v<.12?.0025*Math.sin(Math.PI*v/.12)**2*Math.sin(6*Math.PI*v/.12):0;
      const p=F.stand({width:.095,toe:0,dip:.018});
      p.hips.yaw=at('t')*.25;p.spine.twist=at('t')*a;p.head.turn=at('h');p.head.nod=at('n');p.root.x=jitter;p.breath=.35;
      for(const [s,k] of [['R','r'],['L','l']])Object.assign(p['arm'+s],{swing:at(k)+jitter,spread:at(k+'s'),bend:at(k+'b'),hand:'open',fingers:[1,0,0]});
      return p;
    }
  });
})();
