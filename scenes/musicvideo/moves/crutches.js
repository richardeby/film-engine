/* scenes/musicvideo/moves/crutches.js [FIGURE move, Codex, 2026-12-04]:
   Swing and plant two crutches, swing through and land the good foot. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('crutches',{about:'plant two crutches and swing the good foot through with the other lifted',beats:2,accent:[0,.5],hold:null,travel:.20,views:['side','3q'],
    pose(u,o){
      const plant=U.smooth(U.seg(u,0,.5)),body=U.smooth(U.seg(u,.5,1)),step=U.seg(u,.72,1),x=.20*body,p=F.stand({toe:0});p.root.x=x;p.root.y=.48;p.spine.lean=.035;p.head.nod=.07+.02*U.hash(o.seed||0,2510);
      Object.assign(p.legL,{ik:[.20*U.smooth(step),F.ANKLE+.055*Math.pow(Math.sin(Math.PI*step),2),-.065]});
      Object.assign(p.legR,{ik:[-.09,-.30,.065],from:'hip',knee:[1,.1,.1]});
      const tipx=.10+.20*plant,tipy=.012+.055*Math.pow(Math.sin(Math.PI*U.seg(u,0,.5)),2),topx=x+.012,topy=tipy+Math.sqrt(.70*.70-(topx-tipx)**2),r=F.solve(p),grips={};p.props=[];
      for(const [s,z] of [['L',-1],['R',1]]){
        const tip=[tipx,tipy,z*.17],top=[topx,topy,z*.17],at=V.lerp(tip,top,.77),h=[-.8,-.5,z],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[s]=at;
        p.props.push({piece:"objCrutch",at:"ankleL",o:{component:"shaft-front",geometry:{["shaft-front"]:{type:'stick',a:tip,b:V.add(top,[-.025,0,0]),r:.009,col:'#54a8c5'}}}},
          {piece:"objCrutch",at:"ankleL",o:{component:"shaft-back",geometry:{["shaft-back"]:{type:'stick',a:tip,b:V.add(top,[.025,0,0]),r:.009,col:'#82d5e0'}}}},
          {piece:"objCrutch",at:'hand'+s,o:{component:"underarm",geometry:{["underarm"]:{type:'stick',a:V.add(top,[-.04,0,0]),b:V.add(top,[.04,0,0]),r:.019,col:'#5554a3'}}}},
          {piece:"objCrutch",at:'hand'+s,o:{component:"grip",geometry:{["grip"]:{type:'stick',a:V.add(at,[-.025,0,0]),b:V.add(at,[.025,0,0]),r:.013,col:'#5554a3'}}}},
          {piece:"objCrutch",at:"ankleL",o:{component:"foot",geometry:{["foot"]:{type:'ball',at:tip,r:.012,col:'#354972'}}}});
      }
      p.meta={grips,crutchTips:[tipx,tipy],planted:u>=.5};return p;
    }});
})();
