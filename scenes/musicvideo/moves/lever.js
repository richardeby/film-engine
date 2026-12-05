/* scenes/musicvideo/moves/lever.js [FIGURE move, Codex, 2026-12-04]: Pull a rigid lever on the downbeat, press two sinking buttons, and return the lever late in the cycle. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  const pivot=[.14,.60,.12],leverAt=k=>{const a=1.3-1.1*k;return V.add(pivot,[.15*Math.cos(a),.15*Math.sin(a),0]);};
  const K=[{u:0,k:1},{u:.79,k:1},{u:.90,k:0},{u:.94,k:0},{u:1,k:1}].map(k=>({...k,stop:true}));
  F.define('lever',{
    about:'pull a lever firmly, then press two buttons with the free hand',
    beats:4,accent:[0,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const k=U.track(K,u,'k'),hit=U.pulse(u,0,.08),b1=U.pulse(u,.5,.065),b2=U.pulse(u,.75,.065);
      const p=F.stand({dip:.012+.014*hit,width:.085,toe:0});
      p.root.x=.009*hit;p.spine.lean=.045+.06*hit;p.spine.twist=.025*k;
      p.head.nod=.18+.08*(b1+b2);p.breath=.44+.02*U.hash(o.seed||0,710);
      const R=leverAt(k);
      const blend=U.smooth(U.seg(u,.52,.70))*(1-U.smooth(U.seg(u,.80,.96)));
      const L=[.245,.615-.01*(b1+b2),-.10+.07*blend],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armL.hand='open';p.armL.fingers=[1,-.4,0];
      p.props=[
        {piece:"objControlConsole", at:[0,0,0], o:{component:"body", geometry:{"body":{type:'box',at:[.28,.285,.015],size:[.30,.57,.34],col:'#416cae',top:'#78adcc'}}}},
        {piece:"objControlConsole", at:"handR", o:{component:"pivot", geometry:{"pivot":{type:'block',at:pivot,axis:[0,0,1],len:.04,r:.025,col:'#535b87'}}}},
        {piece:"objControlConsole", at:"handR", o:{component:"lever", geometry:{"lever":{type:'stick',a:pivot,b:R,r:.009,col:'#d5dae6'}}}},
        {piece:"objControlConsole", at:"handR", o:{component:"handle", geometry:{"handle":{type:'ball',at:R,r:.026,col:'#f5b347'}}}},
        {piece:"objControlConsole", at:"handL", o:{component:"button-left", geometry:{"button-left":{type:'block',at:[.245,.588-.01*b1,-.10],axis:[0,1,0],len:.025,r:.022,col:'#df7399'}}}},
        {piece:"objControlConsole", at:"handL", o:{component:"button-right", geometry:{"button-right":{type:'block',at:[.245,.588-.01*b2,-.03],axis:[0,1,0],len:.025,r:.022,col:'#efbe54'}}}},
        {piece:"objControlConsole", at:"handR", o:{component:"indicator", geometry:{"indicator":{type:'ball',at:[.36,.584,.04],r:.019,col:'#70dab0'}}}},
        {piece:"objControlConsole", at:"handR", o:{component:"light", geometry:{"light":{type:'glow',at:[.36,.59,.04],r:.042,a:.65*k,col:'#84ffd5'}}}}
      ];p.meta={grips:{R,L},lever:R,buttons:[b1,b2]};return p;
    }
  });

})();
