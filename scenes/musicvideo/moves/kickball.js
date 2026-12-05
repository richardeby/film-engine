/* scenes/musicvideo/moves/kickball.js [FIGURE move, Codex, 2026-12-04]: A planted left foot supports a right instep kick; a replacement rolls in from ahead. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;

  const K=[{u:0,x:0,y:F.ANKLE},{u:.08,x:0,y:.11},{u:.16,x:-.10,y:.13},
    {u:.25,x:.20,y:.075},{u:.36,x:.32,y:.23},{u:.52,x:0,y:.13},{u:.65,x:0,y:F.ANKLE},{u:1,x:0,y:F.ANKLE}].map(k=>({...k,stop:true}));
  const at=[.344913,.055,.085],radius=.055;
  function ball(u){
    if(u<=.25||u>=.94)return at.slice();
    if(u<.53){const t=(u-.25)/.28;return [at[0]+2.6*t,at[1]+1.4*t-.6*t*t,at[2]];}
    if(u<.68){const t=U.smooth((u-.53)/.15);return [at[0]+2.6+.25*Math.sin(Math.PI*t),U.lerp(.855,.055,t),at[2]];}
    const t=U.smooth((u-.68)/.26);return [at[0]+2.6*(1-t),radius,at[2]];
  }
  F.define('kickball',{
    about:'step into a kick, follow through, and wait for the next ball to roll in',
    beats:4,accent:[.25],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({dip:.021,width:.085,toe:0}),k=U.smooth(U.seg(u,0,.12))*(1-U.smooth(U.seg(u,.52,.7)));
      p.root.z=-.025*k;p.spine.lean=-.045*k;p.spine.twist=.06*U.pulse(u,.25,.16);
      p.head.nod=.18-.12*U.pulse(u,.34,.18);p.breath=.45+.03*U.hash(o.seed||0,610);
      p.legR.ik=[U.track(K,u,'x'),U.track(K,u,'y'),.085];
      p.armL.swing=.08+.45*k;p.armL.bend=.3;p.armL.hand='open';
      p.armR.swing=.05-.2*k;p.armR.spread=.15+.2*k;p.armR.bend=.3;p.armR.hand='open';
      p.props=[{piece:"objBall", at:[0,0,0], o:{component:"body", geometry:{"body":{type:'ball',at:ball(u),r:radius,col:'#779cf2'}}}}];
      p.meta={ball:ball(u),strike:.25};return p;
    }
  });
})();
