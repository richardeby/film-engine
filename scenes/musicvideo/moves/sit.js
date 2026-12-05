/* scenes/musicvideo/moves/sit.js [FIGURE move, Codex, 2026-12-04]: Sit on a box seat,
   rest the hands on the thighs, lean forward and stand. Feet stay put. opts: seed, t. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const keys=[{u:0,x:0,y:.505,l:0},{u:.12,x:-.065,y:.43,l:.6},{u:.25,x:-.17,y:.32,l:.05},
    {u:.5,x:-.17,y:.32,l:.05},{u:.60,x:-.13,y:.35,l:.65},{u:.75,x:0,y:.505,l:0},{u:1,x:0,y:.505,l:0}].map(k=>({...k,stop:true}));
  F.define('sit', {
    about:'sit on a low seat, rest the hands on the thighs, lean forward and stand',
    beats:4,accent:[.25,.75],hold:[.25,.5],travel:0,views:['side','3q'],
    pose(u,o) {
      const p=F.stand({toe:0}),k=U.smooth(U.seg(u,.08,.25))*(1-U.smooth(U.seg(u,.5,.73)));
      p.root.x=U.track(keys,u,'x');p.root.y=U.track(keys,u,'y');p.spine.lean=U.track(keys,u,'l');
      p.breath=.35+.1*Math.sin((o.t===undefined?U.TAU*2*u:o.t*2)+U.TAU*U.hash(o.seed||0,409));p.head.nod=.08*k;
      // A fist-centre solve with the forearm extended by HAND gives an exact thigh contact.
      const r=F.solve(p);
      for(const [a,l,sg] of [['armL','legL',-1],['armR','legR',1]]) {
        const contact=V.lerp(r[l].hip,r[l].knee,.62);contact[1]+=.055;
        const q=F.ik(r[a].sh,contact,F.BONES.upper,F.BONES.fore+F.HAND,[-.55,-.45,sg*.7]);
        p[a].ik=V.addk(contact,V.norm(V.sub(q.mid,contact)),F.HAND);p[a].from='floor';p[a].w=k;p[a].hand='open';p[a].fingers=[1,0,0];
      }
      p.props=[{piece:"objSeat",at:"ankleR",o:{component:"body",geometry:{"body":{type:'box',at:[-.22,.125,0],size:[.23,.25,.30],depth:.08,col:'#4a639c',top:'#6c8ec5'}}}}];
      return p;
    },
  });
})();
