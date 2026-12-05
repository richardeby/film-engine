/* scenes/musicvideo/moves/swordslash.js [FIGURE move, Codex, 2026-12-04]: Four-beat stage sword combo.
   Diagonal cut on 1, cross cut on 2, thrust on 3, recover to guard on 4. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[
    {u:0,x:.23,y:.61,z:-.035,ax:.74,ay:-.57,az:-.35,t:-.13,l:.14},
    {u:.09,x:.19,y:.67,z:-.07,ax:.3,ay:.6,az:-.74,t:-.18,l:.04},
    {u:.16,x:.19,y:.70,z:.10,ax:.35,ay:.05,az:.94,t:.20,l:.02},
    {u:.25,x:.24,y:.68,z:-.065,ax:.74,ay:0,az:-.67,t:-.18,l:.10},
    {u:.36,x:.16,y:.70,z:.01,ax:1,ay:.07,az:0,t:0,l:0},
    {u:.5,x:.31,y:.72,z:.01,ax:1,ay:0,az:0,t:0,l:.16},
    {u:.62,x:.18,y:.70,z:-.04,ax:.6,ay:.8,az:0,t:.05,l:0},
    {u:.75,x:.17,y:.73,z:-.08,ax:.25,ay:.95,az:-.18,t:.10,l:0},
    {u:.88,x:.16,y:.75,z:-.09,ax:-.25,ay:.93,az:-.26,t:.17,l:-.03},
    {u:1,x:.23,y:.61,z:-.035,ax:.74,ay:-.57,az:-.35,t:-.13,l:.14}
  ].map(k=>({...k,stop:true}));
  function grip(p,r,s,at) {
    const h=[-.6,-.7,s==='R'?.9:-.9],a=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(a.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  
  
  F.define('swordslash',{
    about:'a two hand stage sword cuts down, cuts across and thrusts before guard',
    beats:4,accent:[0,.25,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const g=f=>U.track(K,u,f),p=F.stand({width:.115,stagger:.10,dip:.026,toe:0});
      p.spine.twist=g('t');p.spine.lean=g('l');p.head.nod=.07;p.breath=.4+.04*U.hash(o.seed||0,2601);
      const c=[g('x'),g('y'),g('z')],a=V.norm([g('ax'),g('ay'),g('az')]),r=F.solve(p);
      const R=V.addk(c,a,.029),L=V.addk(c,a,-.029);grip(p,r,'R',R);grip(p,r,'L',L);
      const guard=V.addk(c,a,.075),tip=V.addk(guard,a,.48),w=V.norm(V.cross(a,[0,0,1]));
      p.props=[{piece:"objSword",at:"handL",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.addk(c,a,-.075),b:guard,r:.018,col:'#9d4ceb'}}}},
        {piece:"objSword",at:"handR",o:{component:"guard",geometry:{"guard":{type:'stick',a:V.addk(guard,w,-.085),b:V.addk(guard,w,.085),r:.018,col:'#ffc449'}}}},
        {piece:"objSword",at:"handR",o:{component:"blade",geometry:{"blade":{type:'swordslash_blade',a:guard,b:tip}}}}];
      // Segmented luminous arcs sort independently in depth, like the blade's sweep.
      for(const hit of [0,.25,.5]) {
        const k=U.pulse(u,hit,.055);
        for(let j=0;j<8;j++) {
          const a0=-.9+j*.18,a1=a0+.18,rad=.43;
          const point=t=>hit===.25?[.30+rad*Math.cos(t),.68,rad*Math.sin(t)]:[.28+rad*Math.cos(t),.69+rad*Math.sin(t),-.11];
          p.props.push({piece:"objSwordTrail",at:[0,0,0],o:{component:"swordslash-streak",geometry:{"swordslash-streak":{type:'swordslash_streak',a:point(a0),b:point(a1),alpha:k*(1-j/10),rim:false}}}});
        }
      }
      p.meta={grips:{R,L}};return p;
    }
  });
})();
