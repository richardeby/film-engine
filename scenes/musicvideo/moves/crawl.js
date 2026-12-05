/* scenes/musicvideo/moves/crawl.js [FIGURE move, Codex, 2026-12-04]: Diagonal crawl.
   Intersect the thigh spheres to preserve both authored knee contacts exactly. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,S=.12;
  function contact(v,x,z,y,lift){
    if(v<.5)return [x,y,z];
    const t=(v-.5)*2;return [x+2*S*U.smooth(t),y+lift*Math.pow(Math.sin(Math.PI*t),2),z];
  }
  function grip(p,s,at){
    // Open mittens are drawn along fingers from the wrist, not at the fist centre.
    Object.assign(p['arm'+s],{ik:[at[0]-.042,at[1],at[2]],from:'floor',elbow:[-.7,-.3,s==='R'?.6:-.6],hand:'open',fingers:[1,0,0]});
  }
  F.define('crawl',{
    about:'advance on opposite palms and knees with a flat back and lifted gaze',
    beats:4,accent:[0,.5],hold:null,travel:2*S,views:['side','3q'],
    pose(u,o){
      const p=F.base();p.ground='fixed';p.root.x=2*S*u;
      const kr=contact(u,S/2,.11,.039,.065),kl=contact(U.fract(u-.5),u<.5?-S/2:1.5*S,-.11,.039,.065);
      const ar=[kr[1],kr[2]-.05],al=[kl[1],kl[2]+.05],d=Math.hypot(al[0]-ar[0],al[1]-ar[1]);
      const rr=F.BONES.thigh**2-(kr[0]-p.root.x)**2,rl=F.BONES.thigh**2-(kl[0]-p.root.x)**2;
      const a=(rr-rl+d*d)/(2*d),h=Math.sqrt(Math.max(0,rr-a*a)),ey=(al[0]-ar[0])/d,ez=(al[1]-ar[1])/d;
      p.root.y=ar[0]+a*ey-h*ez;p.root.z=ar[1]+a*ez+h*ey;
      p.spine.lean=1.53;p.head.nod=-.45;p.breath=.2+.03*Math.sin(U.TAU*u+U.hash(o.seed||0,902));
      for(const [s,k] of [['R',kr],['L',kl]]){
        const ankle=V.add(k,[-Math.sqrt(F.BONES.shin**2-.07**2),.07,0]);
        const hip=[p.root.x,p.root.y,p.root.z+(s==='R'?.05:-.05)];
        Object.assign(p['leg'+s],{ik:ankle,knee:V.sub(k,V.lerp(hip,ankle,.5)),toe:0,foot:0});
      }
      const hr=contact(U.fract(u-.5),(u<.5?-S/2:1.5*S)+.30,.14,.028,.075),hl=contact(u,S/2+.30,-.14,.028,.075);
      grip(p,'R',hr);grip(p,'L',hl);
      p.meta={knees:{R:kr,L:kl},palms:{R:hr,L:hl}};return p;
    }
  });
})();
