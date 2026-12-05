/* scenes/musicvideo/moves/kite.js [FIGURE move, Codex, 2026-12-04]: Step back, tug
   and feed a kite line, then step forward over eight beats. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  function foot(u,start,end,z){
    const w=U.seg(u,start,end),e=U.smooth(U.seg(w,.18,.82));
    return [-.16*e,F.ANKLE+.065*Math.sin(Math.PI*w)**2,z];
  }
  
  F.define('kite',{
    about:'look up, step back and tug a bright kite, then let out the line',
    beats:8,accent:[.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.020}),back=u<.5;
      for(const [key,z,a,b] of [['legR',.075,0,.125],['legL',-.075,.125,.25]]){
        const q=foot(back?u:u-.5,a,b,z);if(!back)q[0]=-.16-q[0];p[key].ik=q;
      }
      p.root.x=(p.legL.ik[0]+p.legR.ik[0])*.5;
      const tug=U.pulse(u,.25,.10)+U.pulse(u,.5,.10)+U.pulse(u,.75,.10);
      p.spine.lean=-.04-.06*tug;p.head.nod=-.47;p.head.turn=-.1;
      p.armR.ik=[.18-.06*tug,-.12+.055*tug,.12];p.armL.ik=[.14,-.17,-.09];p.armL.hand=p.armR.hand='fist';
      p.breath=.40+.03*U.hash(o.seed||0,2203);
      const r=F.solve(p),R=r.armR.hand,L=r.armL.hand,at=[.78+.13*Math.sin(U.TAU*u),1.65+.06*Math.sin(2*U.TAU*u),-.12+.08*Math.cos(U.TAU*u)];
      p.props=[{piece:"objKiteReel", at:"handL", o:{component:"disc", geometry:{"disc":{type:'plate',at:L,axis:[0,0,1],r:.032,th:.055,col:'#f7b53c'}}}},
        {piece:"objKite", at:"handL", o:{component:"support", geometry:{"support":{type:'stick',a:L,b:R,r:.002,col:'#ffe7a1'}}}},{piece:"objKite", at:"handR", o:{component:"support", geometry:{"support":{type:'stick',a:R,b:at,r:.002,col:'#ffe7a1'}}}},
        {piece:"objKite", at:[0,0,0], o:{component:"kite-diamond", geometry:{"kite-diamond":{type:'kite_diamond',at,sway:.20*Math.sin(U.TAU*u),phase:U.TAU*u}}}}];
      p.meta={grips:{R,L}};return p;
    }
  });
})();
