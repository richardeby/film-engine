/* scenes/musicvideo/moves/hopscotch.js [FIGURE move, Codex, 2026-12-04]: Eight landings
   across chalk squares, alternating one and two feet, airborne about-faces at each end.
   Every landing dwells before the next eased lift. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,PI=Math.PI;
  const xs=[0,.20,.40,.60,.60,.40,.20,0,0];
  const states=xs.map((x,i)=>({x,yaw:i===8?2*PI:i>=4?PI:0,s:i%2?(i%4===1?1:-1):0}));
  function foot(k,side){const lift=k.s&&k.s!==side?.11:0;
    return V.add([k.x,F.ANKLE+lift,0],V.rotY([lift?-.07:0,0,side*.065],k.yaw));}
  
  F.define('hopscotch',{
    about:'hop single and double squares, turn in the air and hop home',
    beats:8,accent:[0,.125,.25,.375,.5,.625,.75,.875],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const t=u*8,i=Math.min(7,Math.floor(t)),v=t-i,a=states[i],b=states[i+1];
      const w=U.seg(v,.18,1),e=U.smooth(U.seg(w,.20,.80)),air=Math.sin(PI*w)**2;
      const p=F.stand({toe:0}),turn=a.yaw!==b.yaw,yaw=U.lerp(a.yaw,b.yaw,U.smooth(w));
      p.root.x=U.lerp(a.x,b.x,e);p.root.z=U.lerp(a.s*.035,b.s*.035,e)*Math.cos(yaw);
      p.root.y=.480+.10*air;p.root.yaw=yaw;
      for(const [key,s] of [['legL',-1],['legR',1]]){
        const q=V.lerp(foot(a,s),foot(b,s),e);q[1]+=.115*air;p[key].ik=q;p[key].yaw=yaw;
      }
      p.spine.lean=.045;p.head.nod=.12*(1-air);p.spine.side=.045*Math.sin(U.TAU*u);
      p.breath=.4+.03*U.hash(o.seed||0,2201);
      for(const [key,s] of [['armL',-1],['armR',1]]){
        p[key].swing=.10+(turn?.08:.30)*air;p[key].bend=.42;p[key].spread=.30+(turn?-.10:.18)*air+.04*s*Math.sin(U.TAU*u);p[key].hand='open';
      }
      p.props=[{piece:"objHopscotchGrid", at:"ankleR", o:{component:"hopscotch-squares", geometry:{"hopscotch-squares":{type:'hopscotch_squares',at:[0,.003,0]}}}}];return p;
    }
  });
})();
