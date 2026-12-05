/* scenes/musicvideo/moves/bandage.js [FIGURE move, Codex, 2026-12-04]:
   Wrap two turns, tuck and hold, then unwind to reset the practice loop. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('bandage',{about:'wrap the opposite forearm, tuck the end and reset the practice wrap',beats:8,accent:[.125,.25,.375,.625],hold:[.625,.75],travel:0,views:['3q','front'],
    pose(u,o){
      const p=F.stand({dip:.008,toe:0});p.head.nod=.28;p.breath=.3+.025*U.hash(o.seed||0,2508);
      Object.assign(p.armL,{ik:[.20,-.14,.015],elbow:[-.6,-.8,-1],hand:'open',fingers:[1,.1,0]});
      const r=F.solve(p),c=V.lerp(r.armL.el,r.armL.wrist,.64),axis=r.armL.dir,b=V.norm(V.cross(axis,[0,1,0])),a=V.norm(V.cross(b,axis));
      const turns=u<.5?2*U.smooth(u/.5):u<.75?2:2*(1-U.smooth((u-.75)/.25)),ang=U.TAU*turns,tuck=U.smooth(U.seg(u,.5,.625))*(1-U.smooth(U.seg(u,.75,.80))),rad=.075-.008*tuck;
      const at=V.add(V.addk(c,a,rad*Math.cos(ang)),V.mul(b,rad*Math.sin(ang))),hint=[-.7,-.4,1],q=F.ik(r.armR.sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
      Object.assign(p.armR,{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:tuck>.1?'open':'fist',fingers:V.mul(a,-1)});
      p.props=[];for(let i=0;i<5;i++)p.props.push({piece:"objBandage",at:i<3?'handR':'handL',o:{component:"disc",geometry:{"disc":{type:'plate',at:V.addk(c,axis,(i-2)*.011),axis,r:.029+.009*turns/2,th:.013,col:i%2?'#d5eaf4':'#edfaff'}}}});
      p.props.push({piece:"objBandage",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at:'handR',axis:b,r:.027,th:.025,col:'#f5eac8'}}}},
        {piece:"objBandage",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(c,a,.034),b:'handR',r:.009,col:'#dbeff5'}}}});p.meta={grips:{R:at},wrapCenter:c,turns};return p;
    }});
})();
