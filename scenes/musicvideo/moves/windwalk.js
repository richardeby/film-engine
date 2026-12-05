/* scenes/musicvideo/moves/windwalk.js [FIGURE move, Codex, 2026-12-04]: Lean into gusts,
   hold a hat and shield with the other arm; two heavy steps in place. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  
  F.define('windwalk',{
    about:'brace into gusts, hold the hat and drag two heavy steps against the wind',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.025}),gust=.5+.5*Math.cos(T*2*u);
      p.spine.lean=.43+.07*gust;p.spine.bend=.04;p.head.nod=-.18;
      p.root.x=-.025;p.root.z=.012*Math.sin(T*u);p.breath=.4+.04*U.hash(o.seed||0,2401);
      for(const [s,off,z] of [['R',0,.075],['L',.5,-.075]]){
        const v=U.fract(u+off),w=U.seg(v,.12,.5),h=Math.sin(Math.PI*w)**2;
        p['leg'+s].ik=[.065*h,F.ANKLE+.085*h,z];
      }
      const r=F.solve(p),at=V.add(r.head,[-.015,.075,.073]),hint=[-.6,-.4,.9];
      const q=F.ik(r.armR.sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
      Object.assign(p.armR,{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'open',fingers:[0,0,-1]});
      Object.assign(p.armL,{ik:[.12,.105,-.245],elbow:[-.5,-.6,-1],hand:'open',fingers:[0,1,0]});
      const brim=V.add(r.head,[0,.075,0]);
      p.props=[{piece:'objHat',at:'handR',o:{component:'disc',geometry:{'disc':{type:'plate',at:brim,axis:[0,1,0],r:.108,th:.009,col:'#df7740',ring:'#f9ad50'}}}},
        {piece:'objHat',at:'handR',o:{component:'block',geometry:{'block':{type:'block',at:V.add(brim,[0,.032,0]),axis:[0,1,0],len:.045,r:.064,col:'#e99446',face:'#ffd06a'}}}}];
      for(let j=0;j<4;j++){
        const t=U.fract(2*u+j/4),v=U.seg(t,0,.8),reset=U.smooth(U.seg(t,.8,1)),x=.75-1.5*v*(1-reset),y=.27+j*.19;
        p.props.push({piece:'objWind',at:[0,0,0],o:{component:'windwalk-streak',geometry:{'windwalk-streak':{type:'windwalk_streak',a:[x,y,-.28],b:[x+.19,y+.02,-.28],alpha:t<.8?.65*Math.sin(Math.PI*v)**2:0,rim:false}}}});
      }
      p.meta={grips:{R:at}};return p;
    }
  });
})();
