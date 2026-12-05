/* scenes/musicvideo/moves/burpee.js [FIGURE move, Codex, 2026-12-04]: Full burpee.
   Plant hands, hop back to a straight plank, hop home, stand and jump, absorb. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v, TOE=F.footAt(-.50,0,1.1,'ball');
  const PX=TOE[0]+.468*Math.sin(1.19),PY=TOE[1]+.468*Math.cos(1.19);
  const K=[
    {u:0,x:0,y:.499,a:0,f:0},
    {u:.125,x:-.07,y:.205,a:1.05,f:.8},
    {u:.1875,x:-.07,y:.205,a:1.05,f:.8},
    {u:.3125,x:PX,y:PY,a:1.19,f:1.1},
    {u:.4375,x:PX,y:PY,a:1.19,f:1.1},
    {u:.5625,x:-.07,y:.205,a:1.05,f:.8},
    {u:.60,x:-.07,y:.205,a:1.05,f:.8},
    {u:.6875,x:0,y:.499,a:0,f:0},
    {u:.75,x:0,y:.499,a:0,f:0},
    {u:.8125,x:0,y:.499,a:0,f:0},
    {u:.875,x:0,y:.43,a:.15,f:0},
    {u:1,x:0,y:.499,a:0,f:0},
  ].map(k=>({...k,stop:true}));
  const AK=[{u:0,a:.05},{u:.125,a:.3},{u:.60,a:.3},{u:.75,a:3},{u:.80,a:3},{u:1,a:.05}].map(k=>({...k,stop:true}));
  F.define('burpee', {
    about:'squat and plant, hop to plank and back, then jump and land softly',
    beats:8,accent:[.375,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const T=f=>U.track(K,u,f),p=F.stand({toe:0,width:.085});
      const back=U.smooth(U.seg(u,.1875,.3125))*(1-U.smooth(U.seg(u,.4375,.5625)));
      const flight=u<.375?U.seg(u,.1875,.3125):U.seg(u,.4375,.5625);
      const tuck=Math.pow(Math.sin(Math.PI*flight),2);
      const hop=.09*Math.pow(Math.sin(Math.PI*flight),1.5);
      const jump=.16*Math.pow(Math.sin(Math.PI*U.seg(u,.6875,.8125)),2);
      const pitch=T('f')+.7*jump/.16;
      p.root.x=T('x');p.root.y=T('y')+jump+(u>=.6875?F.footAt(0,0,pitch,'ball')[1]-F.ANKLE:0);
      // Raise the hips for knee clearance during each tuck; keep the shoulders over the palms.
      p.root.y+=.10*tuck;
      p.spine.lean=Math.acos(U.clamp(Math.cos(T('a'))-.10*tuck/.25,-1,1));
      p.head.nod=-.18*T('a');p.breath=.2+.02*U.hash(o.seed||0,5006);
      for(const [s,z] of [['L',-1],['R',1]]) {
        const ankle=F.footAt(U.lerp(F.BONES.ball,-.50,back),z*.085,pitch,'ball');ankle[1]+=hop+jump;
        Object.assign(p['leg'+s],{ik:ankle,foot:pitch,knee:[1,-.25,0]});
        Object.assign(p['arm'+s],{swing:U.track(AK,u,'a'),spread:.22,bend:.14,hand:'open',fingers:[1,0,0]});
      }
      const contact=U.smooth(U.seg(u,.125,.1875))*(1-U.smooth(U.seg(u,.5625,.60)));
      const R=F.solve(p);
      for(const [s,z] of [['L',-1],['R',1]]) Object.assign(p['arm'+s],{
        ik:V.lerp(R['arm'+s].wrist,[.20,.05,z*.15],contact),from:'floor',elbow:[-1,0,z],
      });
      return p;
    },
  });
})();
