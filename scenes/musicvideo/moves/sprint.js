/* scenes/musicvideo/moves/sprint.js [FIGURE move, Codex, 2026-12-04]: Ball landings,
   powerful opposite arms, high recovery and two flights per travelling cycle. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,T=U.TAU,S=.60,OFF=.27,Z=.065;
  function foot(v,x,z){
    if(v<OFF){const a=.22+.72*U.smooth(v/OFF);return {a:F.footAt(x,z,a,'ball'),p:a};}
    const w=(v-OFF)/(1-OFF),e=U.smooth(w),a=F.footAt(x,z,.94,'ball'),b=F.footAt(x+2*S,z,.22,'ball');
    return {a:[U.lerp(a[0],b[0],e),U.lerp(a[1],b[1],e)+.29*Math.pow(Math.sin(Math.PI*w),1.5),z],p:U.lerp(.94,.22,e)};
  }
  F.define('sprint',{
    about:'drive the knees and opposite arms through fast strides and clear flight',
    beats:2,accent:[0,.5],hold:null,travel:2*S,views:['side','3q'],
    pose(u,o){
      const p=F.base(),c=Math.cos(T*u);p.ground='fixed';
      p.root.x=2*S*u;p.root.y=.485-.017*Math.cos(2*T*(u-OFF/2));
      p.spine.lean=.34+.015*Math.cos(2*T*u);p.spine.twist=.16*c;
      p.hips.yaw=-.09*c;p.head.nod=-.24;p.head.turn=-.07*c;
      p.breath=.5+.08*Math.sin(2*T*u+U.hash(o.seed||0,901));
      for(const [s,z,v,x] of [['R',Z,u,.13],['L',-Z,U.fract(u-.5),u<.5?.13-S:.13+S]]){
        const f=foot(v,x,z);Object.assign(p['leg'+s],{ik:f.a,foot:f.p,toe:0,knee:[1,.25,0]});
        const a=s==='R'?-c:c;Object.assign(p['arm'+s],{swing:.15+.87*a,bend:1.5+.12*a,spread:.18,hand:'fist'});
      }
      return p;
    }
  });
})();
