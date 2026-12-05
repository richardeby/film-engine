/* scenes/musicvideo/moves/newspaper.js [FIGURE move, Codex, 2026-12-04]: Standing broadsheet reading, page turn completing on beat one, shake on beat three. Eight beats. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('newspaper',{about:'read a broadsheet, turn a page on the downbeat and shake it straight',
    beats:8,accent:[0,.25],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const shake=U.pulse(u,.25,.09)*Math.sin(TAU*16*(u-.25)),p=F.stand({dip:.009});
      p.head.nod=.28+.025*Math.sin(TAU*2*u);p.head.turn=.08*Math.sin(TAU*u);
      p.spine.lean=.025;p.breath=.36+.035*Math.sin(TAU*u+U.hash(o.seed||0,1508));
      const c=[.225,.665+.014*shake,0],rt=[0,0,1],up=V.norm([-.28,1,0]);
      const flip=u<.80?0:U.smooth(U.seg(u,.80,1)),a=Math.PI*flip;
      const n=V.mul(V.norm(V.cross(rt,up)),-1),edge=V.addk(V.addk(c,rt,.18),up,-.07);
      const left=V.addk(V.addk(c,rt,-.085),up,.015),right=V.addk(V.addk(c,rt,.085),up,.015);
      const R=u<.12?V.lerp(left,edge,U.smooth(u/.12)):u<.70?edge:u<.80?V.lerp(edge,right,U.smooth((u-.70)/.10)):
        V.addk(V.addk(V.addk(c,up,.015),rt,.085*Math.cos(a)),n,.085*Math.sin(a));
      const L=V.addk(V.addk(c,rt,-.18),up,-.07),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armR.hand=u>.73||u<.07?'open':'fist';
      // The right hand carries a point on the leaf; identical lines join the completed left page at the seam.
      p.props=[{piece:"objNewspaper", at:"handR", o:{component:"newspaper-sheet", geometry:{"newspaper-sheet":{type:'newspaper_sheet',at:c,right:rt,up,flip}}}}];p.meta={grips:{R,L},flip};return p;
    }});

})();
