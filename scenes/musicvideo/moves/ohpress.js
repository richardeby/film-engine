/* scenes/musicvideo/moves/ohpress.js [FIGURE move, Codex, 2026-12-04]: Strict barbell press.
   An exactly vertical level bar, exact grip geometry, and head clearance through the press. opts: seed, plate, bar. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,B=F.BONES;
  const K=[{u:0,h:0},{u:.5,h:1},{u:.94,h:0},{u:1,h:0}].map(k=>({...k,stop:true}));
  F.define('ohpress', {
    about:'press a level bar straight overhead and lower it to the shoulders',
    beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const h=U.track(K,u,'h'),p=F.stand({width:.095,toe:.1,dip:.008}),yb=.79+.275*h;
      const under=U.smooth(U.seg(h,.78,1));
      p.spine.lean=-.18+.21*under;p.head.nod=-.12+.16*under;
      p.breath=.25+.2*h+.02*U.hash(o.seed||0,5011);
      const R=F.solve(p),col=o.plate||'#ff6f61';
      for(const [s,z] of [['L',-1],['R',1]]) {
        const grip=[.065,yb,z*.16],hint=[-.5,-1,z*.45];
        const ik=F.ik(R['arm'+s].sh,grip,B.upper,B.fore+F.HAND,hint);
        const wrist=V.addk(ik.mid,V.sub(grip,ik.mid),B.fore/(B.fore+F.HAND));
        Object.assign(p['arm'+s],{ik:wrist,from:'floor',elbow:hint,hand:'fist'});
      }
      p.props=[{piece:"objBarbell", at:"handL", o:{component:"bar", geometry:{"bar":{type:'bar',a:[.065,yb,-.36],b:[.065,yb,.36],r:.01,col:o.bar||'#d8d0e8'}}}},
        ...[-1,1].map(z=>({piece:"objBarbell", at:["handL","handR"][z<0?0:1], o:{component:["plate-left","plate-right"][z<0?0:1], geometry:{[["plate-left","plate-right"][z<0?0:1]]:{type:'plate',at:[.065,yb,z*.275],axis:[0,0,1],r:.085,th:.035,col}}}}))];
      return p;
    },
  });
})();
