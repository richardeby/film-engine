/* scenes/musicvideo/moves/yoga.js [FIGURE move, Codex, 2026-12-04]: Mountain,
   warrior two and tree. Feet travel only in eased lifted transitions.
   Fixed 2026-12-04 (Codex): The step travelled with its sole near the floor; ease horizontal departure and arrival within the same step times. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  // Ease horizontal travel after lift-off and finish it before the sole settles.
  const step=t=>{const e=U.smooth(t);return t<.22?e*U.smooth(t/.22):t>.78?1-(1-e)*U.smooth((1-t)/.22):e;};
  function arc(a,b,t,h){const e=step(t),v=V.lerp(a,b,e);v[1]=U.lerp(a[1],b[1],U.smooth(t));v[1]+=h*Math.sin(Math.PI*t)**2;return v;}
  F.define('yoga',{
    about:'flow from mountain into warrior two, balance in tree and return calmly',
    beats:16,accent:[.25,.625],hold:[.625,.8125],travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({toe:0}),war=U.smooth(U.seg(u,.0625,.25))*(1-U.smooth(U.seg(u,.375,.5))),tree=U.smooth(U.seg(u,.5,.625))*(1-U.smooth(U.seg(u,.8125,1)));
      const home=[0,F.ANKLE,.075],wide=[0,F.ANKLE,.50],standing=[0,F.ANKLE,-.075],raised=[.025,.385,0];
      let foot=home;
      if(u>=.0625&&u<.25)foot=arc(home,wide,U.seg(u,.0625,.25),.075);
      else if(u>=.25&&u<.375)foot=wide;
      else if(u>=.375&&u<.5)foot=arc(wide,home,U.seg(u,.375,.5),.075);
      else if(u>=.5&&u<.625)foot=arc(home,raised,U.seg(u,.5,.625),.04);
      else if(u>=.625&&u<.8125)foot=raised;
      else if(u>=.8125)foot=arc(raised,home,U.seg(u,.8125,1),.04);
      p.root.z=.32*war-.065*tree;p.root.y=.502-.177*war;p.legR.ik=foot;p.legL.ik=standing;
      p.legR.yaw=1.15*war+Math.PI/2*tree;p.legR.foot=.95*tree;p.legR.toe=0;
      // The core rotates the knee hint partly with the foot; author this pole in world axes.
      p.legR.knee=V.rotY([.65,0,1],-.6*p.legR.yaw);
      p.head.turn=1.1*war;p.head.tilt=.02*Math.sin(U.TAU*u);p.breath=.35+.12*Math.sin((o.t===undefined?U.TAU*2*u:1.5*o.t)+U.hash(o.seed||0,911));
      for(const [s,z] of [['L',-1],['R',1]]){
        Object.assign(p['arm'+s],{spread:.12+1.42*war+.9*Math.sin(Math.PI*tree)-.34*tree,swing:.03+(Math.PI-.07)*tree,bend:.08,hand:'open'});
      }
      return p;
    }
  });
})();
