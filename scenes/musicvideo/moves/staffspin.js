/* scenes/musicvideo/moves/staffspin.js [FIGURE move, Codex, 2026-12-04]: Four-beat middle grip
   staff wheel, alternating palms, then a forward strike on 4 and guard. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,s,at,open){
    const h=[-.6,-.65,s==='R'?1:-1],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:open?'open':'fist'});
  }
  F.define('staffspin',{
    about:'roll a bright staff between the palms then drive a long strike on four',
    beats:4,accent:[.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const spin=3*TAU*U.smooth(U.seg(u,.02,.65)),hit=U.smooth(U.seg(u,.65,.75))*(1-U.smooth(U.seg(u,.84,.99)));
      const p=F.stand({width:.105,stagger:.08,dip:.023,toe:0});
      p.spine.lean=.12*hit;p.spine.twist=.045*Math.sin(spin);p.head.nod=.04;p.breath=.42+.03*U.hash(o.seed||0,2603);
      // Finish the wheel as a cross-body strike. The entire shaft stays ahead of the ribs.
      const a=V.norm(V.lerp([0,Math.cos(spin+.3),Math.sin(spin+.3)],[0,0,1],hit)),c=[.245+.065*hit,.70-.025*hit,.01];
      const R=V.addk(c,a,.048),L=V.addk(c,a,-.048),r=F.solve(p);
      grip(p,r,'R',R,!hit&&Math.sin(spin)>.65);grip(p,r,'L',L,!hit&&Math.sin(spin)<-.65);
      p.props=[];
      // Each short piece gets its own real depth, so the far end never paints over the near hand.
      for(let i=0;i<12;i++)p.props.push({piece:"objStaff",at:[[0,0,0],[0,0,0],"pelvis","handL","handL","handL","handR","handR","handR","handR",[0,0,0],[0,0,0]][i],o:{component:"shaft",geometry:{"shaft":{type:'stick',a:V.addk(c,a,-.52+i*.09),b:V.addk(c,a,-.52+(i+1)*.09),r:i===0||i===11?.022:.013,col:i===0||i===11?'#ffcc54':i===5||i===6?'#8343d9':'#24c6cf'}}}});
      p.meta={grips:{R,L},shaft:{center:c,axis:a}};return p;
    }
  });
})();
