/* scenes/musicvideo/moves/mop.js [FIGURE move, Codex, 2026-12-04]: Four-beat floor figure eight; two fixed grips, trailing wet sheen. opts: seed (small breathing variation). 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const headAt=u=>[.39+.055*Math.sin(2*TAU*u),.009,.18*Math.sin(TAU*u)];
  
  F.define('mop',{about:'guide a wet mop through broad figure eights with both hands',beats:4,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.095,dip:.014,toe:0});
      p.root.z=.012*Math.sin(TAU*u);p.spine.lean=.075+.025*Math.sin(2*TAU*u);p.spine.twist=.09*Math.sin(TAU*u);p.head.nod=.28;
      p.breath=.4+.025*Math.sin(TAU*u+U.hash(o.seed||0,1301));
      const a=headAt(u),b=[.145,.85,.055*Math.sin(TAU*u)],R=V.lerp(a,b,.67),L=V.lerp(a,b,.88),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[];
      for(let i=1;i<=9;i++){const at=headAt(u-i*.012);at[1]=.002;p.props.push({piece:"objWaterDrops", at:[0,0,0], o:{component:"glow", geometry:{"glow":{type:'glow',at,r:.04,a:.12*(1-i/10),col:'#92eff1',rim:false}}}});}
      p.props.push({piece:"objMop", at:[0,0,0], o:{component:"head", geometry:{"head":{type:'mop_head',at:a}}}},{piece:"objMop", at:[0,0,0], o:{component:"handle", geometry:{"handle":{type:'stick',a:V.add(a,[0,.018,0]),b,r:.009,col:'#df9c54'}}}});
      p.meta={grips:{R,L},floorHead:a};return p;
    }});

})();
