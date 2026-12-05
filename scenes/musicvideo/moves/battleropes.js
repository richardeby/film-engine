/* scenes/musicvideo/moves/battleropes.js [FIGURE move, Codex, 2026-12-04]: Two beats: alternating eighth-note arm pulses, waves travel toward two fixed anchors. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  
  F.define('battleropes',{about:'sit into an athletic stance and send alternating waves down two ropes',beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],pose(u,o){
    const wave=Math.cos(U.TAU*2*u),p=F.stand({width:.15,toe:.12,dip:.09});p.root.x=-.045;p.spine.lean=.28;p.head.nod=.1;p.head.tilt=.015*(U.hash(o.seed||0,1410)-.5);
    for(const [key,side] of [['armL',-1],['armR',1]])Object.assign(p[key],{swing:.65+side*.45*wave,spread:.23,bend:.28,hand:'fist'});
    p.props=[{piece:"objRopeAnchor",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[1.8,.025,0],size:[.1,.05,.5],col:'#514474'}}}},...['L','R'].map((side,i)=>({piece:"objBattleRope",at:"ankleR",o:{component:"battleropes-rope",geometry:{"battleropes-rope":{type:'battleropes_rope',hand:'hand'+side,anchor:[1.8,.055,i?.21:-.21],phase:u,offset:i?0:Math.PI,col:i?'#ffbc40':'#f36765'}}}}))];return p;
  }});

})();
