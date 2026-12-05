/* scenes/musicvideo/moves/ropeclimb.js [FIGURE move, Codex, 2026-12-04]: Four-beat rope climb.
   Alternate exact grips each beat, knees tuck and feet clamp; repeating braid scrolls down.
   The body remains airborne in place. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  F.define('ropeclimb',{
    about:'climb hand over hand with bent legs clamping a scrolling golden rope',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const bob=.016*Math.sin(U.TAU*4*u),p=F.stand({toe:0});p.root.y=.60+bob;p.root.x=-.015;p.spine.lean=.06;
      p.head.nod=-.24;p.breath=.45+.03*U.hash(o.seed||0,2611);
      for(const [s,z] of [['L',-1],['R',1]])Object.assign(p['leg'+s],{ik:[.19,.31+bob,z*.041],knee:[1,.1,z*.15],foot:0});
      const r=F.solve(p),grips={};
      for(const [s,offset,z] of [['L',0,-1],['R',.5,1]]){
        const v=U.fract(2*u+offset),pull=U.seg(v,0,.72),reach=U.seg(v,.72,1),a=U.smooth(reach);
        const target=[.22+.075*Math.pow(Math.sin(Math.PI*reach),2),v<.72?1.035-.18*U.smooth(pull):U.lerp(.855,1.035,a),z*.014];
        const h=[-.65,-.6,z],q=F.ik(r['arm'+s].sh,target,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+s],{ik:V.addk(target,V.norm(V.sub(q.mid,target)),F.HAND),from:'floor',elbow:h,hand:v<.72?'fist':'open'});
        if(v<.72)grips[s]=target;
      }
      p.props=[{piece:'objClimbingRope',at:'ankleR',o:{component:'ropeclimb-rope',geometry:{'ropeclimb-rope':{type:'ropeclimb_rope',a:[.22,.12,0],b:[.22,1.55,0],scroll:.05*U.fract(u*4)}}}}];
      p.meta={grips,ropeX:.22,footClampZ:.041};return p;
    }
  });
})();
